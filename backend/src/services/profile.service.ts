import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { comparePassword, hashPassword } from "../utils/hash";
import { UpdateProfileInput, ChangePasswordInput } from "../validators/profile.validator";

export async function getProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, avatarColor: true, createdAt: true },
  });
  if (!user) throw ApiError.notFound("User not found");
  return user;
}

export async function updateProfile(userId: string, input: UpdateProfileInput) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: input,
    select: { id: true, name: true, email: true, avatarColor: true, createdAt: true },
  });
  return user;
}

export async function changePassword(userId: string, input: ChangePasswordInput) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw ApiError.notFound("User not found");

  const isMatch = await comparePassword(input.currentPassword, user.passwordHash);
  if (!isMatch) throw ApiError.badRequest("Current password is incorrect");

  const passwordHash = await hashPassword(input.newPassword);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
}
