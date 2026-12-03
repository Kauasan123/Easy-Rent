import { useState, useEffect } from 'react'
import * as Icons from '../icons/icons'
import Logo from "../assets/ImagensExtras/LogoEasy-Rent.png";
import { Link } from 'react-router-dom';
import AvatarUsuario from './AvatarUsuario';

const HeaderLogado = () => {

    const [usuarioNome, setUsuarioNome] = useState(
        sessionStorage.getItem('usuarioNome') || 'Usuário'
    );

    const [usuarioAvatar, setUsuarioAvatar] = useState('');
    const [avatarErro, setAvatarErro] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {

        const usuarioId = sessionStorage.getItem('usuarioId');

        if (!usuarioId) return;
        const buscarDadosUsuario = async () => {
            try {

                const resposta = await fetch(
                    `${import.meta.env.VITE_API_URL}/usuarios/${usuarioId}`
                );

                if (resposta.ok) {
                    const dados = await resposta.json();

                    setUsuarioNome(dados.nome || 'Usuário');

                    if (dados.avatarPath) {
                        setUsuarioAvatar(dados.avatarPath);
                        setAvatarErro(false);
                    } else {
                        setUsuarioAvatar('');
                    }

                }

            } catch (error) {
                console.error(
                    'Erro ao buscar dados do usuário no Header:',
                    error
                );
            }
        };

        buscarDadosUsuario();

        window.addEventListener('focus', buscarDadosUsuario);

        return () => {
            window.removeEventListener('focus', buscarDadosUsuario);
        };

    }, []);

    return (
        <>
            <div className='pb-3 pt-3 flex flex-row items-center justify-between border-b border-preto-principal text-preto-texto-principal px-10'>
                <img className='h-20' src={Logo} alt="Logo de EasyRent" />

                <div className='flex flex-row items-center gap-10'>
                    <div className='flex flex-row gap-8 font-medium text-[1.125rem] text-preto-texto-principal'>
                        <Link to="/principal" className='hover:text-beje-principal transition-colors'>Home</Link>
                        <Link to="/principal#Contatos" className='hover:text-beje-principal transition-colors'>
                            Sobre
                        </Link>
                        <Link to="/VerReservas" className='hover:text-beje-principal transition-colors'>Minhas Reservas</Link>
                        <Link to="#Contatos" className='hover:text-beje-principal transition-colors'>Contatos</Link>
                    </div>

                    {/* Usuário Logado */}
                    <div className='flex items-center gap-3'>
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-beje-principal shrink-0">
                            <AvatarUsuario nome={usuarioNome} src={usuarioAvatar} className="h-full w-full" />
                        </div>

                        <div className='flex flex-col leading-tight'>
                            <span className='font-bold text-sm text-preto-texto-principal'>
                                {usuarioNome}
                            </span>
                            <a href="/Perfil" className='text-xs text-beje-principal font-semibold hover:underline transition-all'>
                                Ver Perfil
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HeaderLogado;