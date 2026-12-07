import { useState } from 'react';
import AjustarFoto from './AjustarFoto';
import avatarPadrao from "../assets/avatar_padrao.jpg";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { cadastroSchema } from '../schemas/cadastroSchema';
import './Cadastro.css';

function Cadastro() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(cadastroSchema)
    });

    // Dados do usuário
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');

    // Foto de perfil
    const [foto, setFoto] = useState(avatarPadrao);
    const [imagemOriginal, setImagemOriginal] = useState(null);

    // Controla a exibição do editor
    const [mostrarEditor, setMostrarEditor] = useState(false);

    // Mensagem de cadastro
    const [mensagem, setMensagem] = useState('');

    // Cadastro do usuário
    function cadastrar(dados) {

        const dadosCadastro = {
            ...dados,
            telefone,
            foto
        };

        console.log('Dados coletados:', dadosCadastro);

        setMensagem('Cadastro realizado com sucesso!');
    }

    // Carregar foto selecionada
    function carregarFoto(e) {

        const arquivo = e.target.files[0];

        if (!arquivo) return;

        if (!arquivo.type.startsWith('image/')) {
            setMensagem('Selecione um arquivo de imagem!');
            e.target.value = '';
            return;
        }

        const leitor = new FileReader();

        leitor.onload = () => {
            setImagemOriginal(leitor.result);

            // Mostra o editor após carregar a foto
            setMostrarEditor(true);

            setMensagem('');
        };

        leitor.onerror = () => {
            setMensagem('Não foi possível carregar a imagem.');
        };

        leitor.readAsDataURL(arquivo);

        // Permite selecionar novamente o mesmo arquivo
        e.target.value = '';
    }

    // Receber a imagem recortada
    function atualizarFoto(imagemFinal) {

        setFoto(imagemFinal);

        // Fecha o editor
        setMostrarEditor(false);

        // Limpa a imagem original
        setImagemOriginal(null);
    }

    // Cancelar ajuste
    function cancelarAjuste() {

        setMostrarEditor(false);
        setImagemOriginal(null);
    }

    return (

        <div className="cadastro-container">

            <h1 className="cadastro-title">
                Cadastro de usuário
            </h1>

            {/* Foto de perfil */}
            <div className="imagem-usuario">

                <img
                    src={foto}
                    alt="Foto de perfil"
                    className="foto-perfil"
                />

                <label className="botao-foto">
                    Carregar foto

                    <input
                        type="file"
                        accept="image/*"
                        onChange={carregarFoto}
                        hidden
                    />
                </label>

            </div>

            {/* Formulário */}
            <form onSubmit={handleSubmit(cadastrar)}>

                <div className="cadastro-field">

                    <label
                        className="cadastro-label"
                        htmlFor="nome"
                    >
                        Nome:
                    </label>

                    <input
                        className="cadastro-input"
                        type="text"
                        id="nome"
                        placeholder="Digite seu nome"
                        {...register('nome')}
                    />

                    {errors.nome && (
                        <p className="mensagem-erro">
                            {errors.nome.message}
                        </p>
                    )}

                </div>

                <div className="cadastro-field">

                    <label
                        className="cadastro-label"
                        htmlFor="email"
                    >
                        Email:
                    </label>

                    <input
                        className="cadastro-input"
                        type="email"
                        id="email"
                        placeholder="Digite seu email"
                        {...register('email')}
                    />

                    {errors.email && (
                        <p className="mensagem-erro">
                            {errors.email.message}
                        </p>
                    )}

                </div>

                <div className="cadastro-field">

                    <label
                        className="cadastro-label"
                        htmlFor="senha"
                    >
                        Senha:
                    </label>

                    <input
                        className="cadastro-input"
                        type="password"
                        id="senha"
                        placeholder="Digite sua senha"
                        {...register('senha')}
                    />

                    {errors.senha && (
                        <p className="mensagem-erro">
                            {errors.senha.message}
                        </p>
                    )}

                </div>

                <div className="cadastro-field">

                    <label
                        className="cadastro-label"
                        htmlFor="confirmarSenha"
                    >
                        Confirmar senha:
                    </label>

                    <input
                        className="cadastro-input"
                        type="password"
                        id="confirmarSenha"
                        placeholder="Confirme sua senha"
                        {...register('confirmarSenha')}
                    />

                    {errors.confirmarSenha && (
                        <p className="mensagem-erro">
                            {errors.confirmarSenha.message}
                        </p>
                    )}

                </div>

                <div className="cadastro-field">

                    <label
                        className="cadastro-label"
                        htmlFor="idade"
                    >
                        Idade:
                    </label>

                    <input
                        className="cadastro-input"
                        type="number"
                        id="idade"
                        placeholder="Digite sua idade"
                        {...register('idade')}
                    />

                    {errors.idade && (
                        <p className="mensagem-erro">
                            {errors.idade.message}
                        </p>
                    )}

                </div>

                <div className="cadastro-field">

                    <label
                        className="cadastro-label"
                        htmlFor="telefone"
                    >
                        Telefone:
                    </label>

                    <input
                        className="cadastro-input"
                        type="tel"
                        id="telefone"
                        placeholder="Digite seu telefone"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        required
                    />

                </div>

                <div className="cadastro-button-container">

                    <button
                        className="cadastro-button"
                        type="submit"
                    >
                        Cadastrar
                    </button>

                </div>

                {mensagem && (
                    <div className="mensagem-container">
                        <p className="mensagem-cadastro">
                            {mensagem}
                        </p>
                    </div>
                )}

            </form>

            {/* Exibição condicional do editor */}
            {mostrarEditor && imagemOriginal && (

                <AjustarFoto
                    imagem={imagemOriginal}
                    onAtualizar={atualizarFoto}
                    onCancelar={cancelarAjuste}
                />

            )}

        </div>
    );
}

export default Cadastro;
