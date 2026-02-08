import { Injectable } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    // Only for checking users (optional)
    findAll() {
        return this.prisma.user.findMany({
            select: {
                id: true,
                email: true,
                role: true,
                branch: { select: { id: true, name: true } },
            },
            orderBy: { id: "desc" },
        });
    }
}
