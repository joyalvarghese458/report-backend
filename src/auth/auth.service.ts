import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService) { }

    async login(email: string, password: string) {
        const user = await this.prisma.user.findUnique({
            where: { email },
            include: { branch: true },
        });

        if (!user || user.password !== password) {
            throw new UnauthorizedException("Invalid email or password");
        }

        // simple demo "token" (no JWT yet)
        return {
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                branch: user.branch ? { id: user.branch.id, name: user.branch.name } : null,
            },
        };
    }
}
