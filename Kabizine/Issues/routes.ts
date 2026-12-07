import type { Express, Request, Response } from "express";

export default function IssueRoutes(app: Express, db: any) {
  // optional ?medium=zine&title=gender filters for the library
  const findAllIssues = (req: Request, res: Response) => {
    const { medium, title } = req.query;
    let issues = db.issues;
    if (medium) issues = issues.filter((i: any) => i.medium === medium);
    if (title) {
      const t = String(title).toLowerCase();
      issues = issues.filter((i: any) =>
        `${i.title} ${i.subtitle}`.toLowerCase().includes(t),
      );
    }
    res.json(issues);
  };
  const findIssueById = (req: Request, res: Response) => {
    const issue = db.issues.find((i: any) => i._id === req.params.issueId);
    if (!issue) {
      res.sendStatus(404);
      return;
    }
    res.json(issue);
  };
  const findAllCharacters = (req: Request, res: Response) => {
    res.json(db.characters);
  };
  app.get("/api/issues", findAllIssues);
  app.get("/api/issues/:issueId", findIssueById);
  app.get("/api/characters", findAllCharacters);
}
