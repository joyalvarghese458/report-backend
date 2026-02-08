import { Body, Controller, Get, Headers, Post, Query } from "@nestjs/common";
import { ReportsService } from "./reports.service";

type Role = "HEAD_OFFICE" | "BRANCH_USER";

@Controller("reports")
export class ReportsController {
  constructor(private reports: ReportsService) { }

  @Get()
  list(
    @Headers("x-role") role: Role,
    @Headers("x-branch-id") branchIdHeader?: string,
    @Query("branchId") filterBranchIdQuery?: string,
  ) {
    const userBranchId = branchIdHeader ? Number(branchIdHeader) : undefined;
    const filterBranchId = filterBranchIdQuery ? Number(filterBranchIdQuery) : undefined;

    return this.reports.listReports(role, userBranchId, filterBranchId);
  }

  @Post()
  create(
    @Headers("x-role") role: Role,
    @Headers("x-branch-id") branchIdHeader: string | undefined,
    @Body() body: { title: string; amount: number; branchId?: number },
  ) {
    const userBranchId = branchIdHeader ? Number(branchIdHeader) : undefined;
    return this.reports.createReport(role, userBranchId, body);
  }
}
