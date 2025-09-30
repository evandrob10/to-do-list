import type { Response } from "express";

export class TaskView {
  static success(res: Response, data: any, status: number = 200): void {
    res.status(status).json({ sucess: true, data });
  }

  static error(res: Response, message: string, status: number = 400): void {
    res.status(status).json({ sucess: false, error: message });
  }
}
