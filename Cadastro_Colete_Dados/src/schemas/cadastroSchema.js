
import { z } from 'zod';

export const cadastroSchema = z.object({

    nome: z.string()
        .min(3, 'O nome deve ter pelo menos 3 caracteres'),

    email: z.string()
        .min(1, 'O e-mail é obrigatório')
        .email('Digite um e-mail válido'),

    senha: z.string()
        .min(8, 'A senha deve ter pelo menos 8 caracteres'),

    confirmarSenha: z.string()
        .min(1, 'Confirme sua senha'),

    idade: z.string()
        .min(1, 'A idade é obrigatória')
        .transform((valor) => Number(valor))
        .pipe(
            z.number()
                .int('A idade deve ser um número inteiro')
                .min(18, 'Você precisa ter pelo menos 18 anos')
        ),

}).refine(
    (dados) => dados.senha === dados.confirmarSenha,
    {
        message: 'As senhas não são iguais',
        path: ['confirmarSenha'],
    }
);
