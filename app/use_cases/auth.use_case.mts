import { roles } from "../domain/enums/roles.enum.mjs";
import { IUserEntity } from "../domain/interfaces/user.interface.mjs";
import { IAuthRepository } from "../domain/repositories/auth.repository.mjs";
import { ITokenRepository } from "../domain/repositories/token.repository.mjs";
import { IUserRepository } from "../domain/repositories/user.repository.mjs";
import {
  comparePassword,
  hashPassword,
} from "../infrastructure/services/encryption/bcrypt.mjs";
import {
  signAccessToken,
  signRefreshToken,
} from "../infrastructure/services/encryption/jose.mjs";
import { LoginDTO } from "../interface_adapters/schemas/auth/login.schema.mjs";
import { RegisterUserDTO } from "../interface_adapters/schemas/auth/register-user.schema.mjs";

export class AuthUseCase {
  private authRepository: IAuthRepository;
  private userRepository: IUserRepository;
  private tokenRepository: ITokenRepository;

  constructor(
    authRepository: IAuthRepository,
    userRepository: IUserRepository,
    tokenRepository: ITokenRepository
  ) {
    this.authRepository = authRepository;
    this.userRepository = userRepository;
    this.tokenRepository = tokenRepository;
  }

  async login(
    data: LoginDTO
  ): Promise<{ accessToken: string; refreshToken: string; user: IUserEntity }> {
    try {
      const user = await this.userRepository.getByEmail(data.email);
      if (!user) {
        throw new Error("User or password doesn't exist");
      }

      const comparedPassword = await comparePassword(
        data.password,
        user.password
      );
      if (!comparedPassword) {
        throw new Error("User or password doesn't exist");
      }

      const accessToken = await signAccessToken({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
      const refreshToken = await signRefreshToken();

      await this.tokenRepository.create(user.id, refreshToken);

      return {
        accessToken,
        refreshToken,
        user,
      };
    } catch (error) {
      return error;
    }
  }

  async logout(refrestToken: string) {
    try {
      await this.tokenRepository.deleteByToken(refrestToken);
    } catch (error) {
      return error;
    }
  }

  async refreshToken(refreshToken: string) {
    try {
      const token = await this.tokenRepository.getByToken(refreshToken);
      if (!token) {
        throw new Error("Invalid refresh token");
      }

      if (token.expiresAt < Date.now()) {
        await this.tokenRepository.deleteByToken(refreshToken);
        throw new Error("Refresh token expired");
      }

      await this.tokenRepository.deleteByToken(refreshToken);

      const newRefresToken = await signRefreshToken();

      await this.tokenRepository.create(token.userId, newRefresToken);

      const user = await this.userRepository.getById(token.userId);
      const newAccessToken = await signAccessToken({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      });

      return {
        newAccessToken,
        newRefresToken,
      };
    } catch (error) {
      return error;
    }
  }

  async register(data: RegisterUserDTO) {
    try {
      console.log({ data });
      const newUser: IUserEntity = {
        ...data,
        password: await hashPassword(data.password),
        role: roles.USER,
      };
      console.log({ data });
      return await this.authRepository.register(newUser);
    } catch (error) {
      return error;
    }
  }
}
