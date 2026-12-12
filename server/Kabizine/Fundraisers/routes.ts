import type { Express, Request, Response } from "express";

const GIVEBUTTER_API = "https://api.givebutter.com/v1";
const API_KEY =
  process.env.GIVEBUTTER_API_KEY ||
  "14090|wnobyD2b9pCVCuDoF3fy2HKSIu27Cs0JlOY3pjaY";
// The fundraiser KABIZINE features is looked up on Givebutter by this title
const FUNDRAISER_TITLE =
  process.env.FUNDRAISER_TITLE || "Fundraiser for LGBTQ+ Refugees in South Sudan";

// organizes givebutter data
const toFundraiser = (c: any) => ({
  id: String(c.id),
  title: c.title,
  // the Givebutter subtitle is used as the fundraiser's description
  description: c.subtitle || c.description || "",
  goal: Number(c.goal) || 0,
  raised: Number(c.raised) || 0,
  current: c.status === "active",
  url: c.url,
});

// public-safe view of a transaction (no email, phone or address)
const toDonation = (t: any) => ({
  _id: String(t.id),
  name: [t.first_name, t.last_name].filter(Boolean).join(" ") || "Anonymous",
  amount: Number(t.amount) || 0,
  date: String(t.transacted_at || t.created_at || "").slice(0, 10),
});

export default function FundraiserRoutes(app: Express, db: any) {
  const fetchRemote = async (path: string) => {
    const response = await fetch(`${GIVEBUTTER_API}${path}`, {
      headers: { Authorization: `Bearer ${API_KEY}`, Accept: "application/json" },
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Givebutter responded ${response.status}`);
    return response.json();
  };

  // follows Givebutter pagination and returns every row
  const fetchAll = async (path: string) => {
    const sep = path.includes("?") ? "&" : "?";
    const rows: any[] = [];
    for (let page = 1, last = 1; page <= last; page++) {
      const res = await fetchRemote(`${path}${sep}per_page=100&page=${page}`);
      rows.push(...(res?.data || []));
      last = res?.meta?.last_page || 1;
    }
    return rows;
  };

  const findCampaignByTitle = async (title: string) => {
    const wanted = title.trim().toLowerCase();
    const campaigns = await fetchAll("/campaigns");
    return campaigns.find((c: any) => String(c.title).trim().toLowerCase() === wanted);
  };

  // fundraiser + its donations from Givebutter, plus KABIZINE's products
  const withDetails = async (campaign: any) => {
    const transactions = await fetchAll(`/transactions?campaign_id=${campaign.id}`);
    return {
      ...toFundraiser(campaign),
      donations: transactions
        .filter((t: any) => t.status === "succeeded")
        .map(toDonation)
        .sort((a: any, b: any) => a.date.localeCompare(b.date)),
      products: db.products,
    };
  };

  const handle =
    (fn: (req: Request, res: Response) => Promise<void>) =>
    async (req: Request, res: Response) => {
      try {
        await fn(req, res);
      } catch (e) {
        console.error(e);
        res.status(502).json({ message: "Unable to reach Givebutter" });
      }
    };

  const searchFundraisers = handle(async (req, res) => {
    const criteria = String(req.query.criteria || "").toLowerCase();
    const campaigns = await fetchAll("/campaigns");
    res.json(
      campaigns
        .map(toFundraiser)
        .filter((f: any) =>
          `${f.title} ${f.description}`.toLowerCase().includes(criteria),
        ),
    );
  });

  const findByTitle = handle(async (req, res) => {
    const title = String(req.params.title || req.query.title || FUNDRAISER_TITLE);
    const campaign = await findCampaignByTitle(title);
    if (!campaign) {
      res.sendStatus(404);
      return;
    }
    res.json(await withDetails(campaign));
  });

  const findById = handle(async (req, res) => {
    const remote = await fetchRemote(
      `/campaigns/${encodeURIComponent(req.params.id as string)}`,
    );
    if (!remote) {
      res.sendStatus(404);
      return;
    }
    res.json(await withDetails(remote.data ?? remote));
  });

  // KABIZINE's own donation records (linked to user accounts, for profiles)
  const findDonations = (req: Request, res: Response) => {
    const { userId } = req.query;
    res.json(userId ? db.donations.filter((d: any) => d.userId === userId) : db.donations);
  };

  app.get("/api/fundraisers/search", searchFundraisers);
  app.get("/api/fundraisers/current", findByTitle);
  app.get("/api/fundraisers/title/:title", findByTitle);
  app.get("/api/fundraisers/:id", findById);
  app.get("/api/donations", findDonations);
}
