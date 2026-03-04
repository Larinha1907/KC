import './PageLogin.css'

import ImgLogo from '../componentes/ImgLogo';
import InputUsuario from '../componentes/InputUsuario';
import InputSenha from '../componentes/InputSenha';
import TextEsqSenha from '../componentes/TextEsqSenha';
import BottonEntrar from '../componentes/BottonEntrar';
import TextCriarConta from '../componentes/TextCriarConta';

function PageLogin(){ 
    return(
        <div className='page-login'>

            <div className='form-login'>
                <ImgLogo />

                <div className='bloco-1'>
                   
                    <InputUsuario placeholder="Usuário"/>
                    <InputSenha placeholder="Senha"/>
                    <TextEsqSenha />
                </div>


                <div className='bloco-2'>
                    <BottonEntrar title="Entrar no Kicafé"/>
                    <TextCriarConta />
                </div>
            </div>

        </div>
    );
} 

export default PageLogin; 