import type { Express, Request, Response } from "express";

// Givebutter is the remote API for fundraisers.
// With no GIVEBUTTER_API_KEY in .env we fall back to the sample data in the database.
const GIVEBUTTER = "https://api.givebutter.com/v1";
const API_KEY = process.env.GIVEBUTTER_API_KEY;

export default function FundraiserRoutes(app: Express, db: any) {
  const fetchRemote = async (path: string) => {
    const response = await fetch(`${GIVEBUTTER}${path}`, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    return response.json();
  };

  // remote search -> list of summaries
  const searchFundraisers = async (req: Request, res: Response) => {
    const criteria = String(req.query.criteria || "").toLowerCase();
    if (!API_KEY) {
      res.json(
        db.fundraisers.filter((f: any) =>
          `${f.title} ${f.description}`.toLowerCase().includes(criteria),
        ),
      );
      return;
    }
    const remote = await fetchRemote("/campaigns");
    const results = (remote.data || [])
      .filter((c: any) => `${c.title} ${c.description}`.toLowerCase().includes(criteria))
      .map((c: any) => ({
        id: String(c.id),
        title: c.title,
        description: c.description,
        goal: c.goal,
        raised: c.raised,
        current: c.status === "active",
      }));
    res.json(results);
  };

  // remote details + related local data (donations and products)
  const findFundraiserById = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    let fundraiser;
    if (!API_KEY) {
      fundraiser = db.fundraisers.find((f: any) => f.id === id);
    } else {
      const c = (await fetchRemote(`/campaigns/${id}`)).data;
      fundraiser = c && { id: String(c.id), title: c.title, description: c.description, goal: c.goal, raised: c.raised, current: c.status === "active" };
    }
    if (!fundraiser) {
      res.sendStatus(404);
      return;
    }
    res.json({
      ...fundraiser,
      donations: db.donations.filter((d: any) => d.campaignId === id),
      products: db.products.filter((p: any) => p.campaignId === id),
    });
  };

  const findDonations = (req: Request, res: Response) => {
    const { userId } = req.query;
    const donations = userId
      ? db.donations.filter((d: any) => d.userId === userId)
      : db.donations;
    res.json(donations);
  };

  app.get("/api/fundraisers/search", searchFundraisers);
  app.get("/api/fundraisers/:id", findFundraiserById);
  app.get("/api/donations", findDonations);
}
