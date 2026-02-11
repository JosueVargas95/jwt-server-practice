export const roles = Object.freeze({
  ADMIN: "Admin",
  USER: "Usuario",
});

export type Role = (typeof roles)[keyof typeof roles];
export const role = Object.values(roles) as [Role, ...Role[]];
