import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { GrpcClientService } from '../grpc/grpc-client.service';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private grpcClient: GrpcClientService,
  ) {}

  async validateUser(email: string, password: string) {
    console.log('[AUTH] Validating user:', email);
    try {
      const userService = this.grpcClient.getUserService();
      console.log('[AUTH] Got user service, calling validateUser...');
      console.log('[AUTH] UserService type:', typeof userService);
      console.log('[AUTH] ValidateUser function:', typeof userService.validateUser);
      
      const resultObservable = userService.validateUser({ email, password });
      console.log('[AUTH] Result observable:', resultObservable);
      console.log('[AUTH] Result observable type:', typeof resultObservable);
      
      const result: any = await lastValueFrom(resultObservable);
      console.log('[AUTH] ValidateUser result after lastValueFrom:', JSON.stringify(result));
      
      if (result && result.valid) {
        console.log('[AUTH] User is valid');
        return result.user;
      }
      console.log('[AUTH] User is invalid or not found');
      return null;
    } catch (error) {
      console.error('[AUTH] Validation error:', error);
      return null;
    }
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}