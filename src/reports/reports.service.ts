import { ForbiddenException, Injectable } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";

type Role = "HEAD_OFFICE" | "BRANCH_USER";

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) { }

  async listReports(role: Role, userBranchId?: number, filterBranchId?: number) {
    if (role === "BRANCH_USER") {
      if (!userBranchId) throw new ForbiddenException("Branch user has no branch");

      return this.prisma.report.findMany({
        where: { branchId: userBranchId },
        include: { branch: true },
        orderBy: { id: "desc" },
      });
    }

    return this.prisma.report.findMany({
      where: filterBranchId ? { branchId: filterBranchId } : {},
      include: { branch: true },
      orderBy: { id: "desc" },
    });
  }

  async createReport(
    role: Role,
    userBranchId: number | undefined,
    data: { title: string; amount: number; branchId?: number },
  ) {
    // Branch user: must create only for their own branch
    if (role === "BRANCH_USER") {
      if (!userBranchId) throw new ForbiddenException("Branch user has no branch");

      return this.prisma.report.create({
        data: {
          title: data.title,
          amount: data.amount,
          branchId: userBranchId, // ✅ force own branch
        },
        include: { branch: true },
      });
    }

    // Head office: must provide branchId
    if (!data.branchId) {
      throw new ForbiddenException("Head office must choose a branchId");
    }

    return this.prisma.report.create({
      data: {
        title: data.title,
        amount: data.amount,
        branchId: data.branchId,
      },
      include: { branch: true },
    });
  }
}
