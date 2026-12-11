import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { MdEmail, MdLock, MdPerson } from 'react-icons/md';

import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { api } from '../../services/api';
import {
  Container,
  SubtitleCadastro,
  Title,
  TitleCadastro,
  Wrapper,
  Terms,
  LoginText,
  LoginLink,
} from './styles';

const Cadastro = () => {
  const navigate = useNavigate();
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      nome: '',
      email: '',
      senha: '',
    },
  });

  const onSubmit = async (dados) => {
    try {
      await api.post('/users', dados);
      reset();
      alert('Conta criada com sucesso!');
      navigate('/login', { replace: true });
    } catch {
      alert('Não foi possível cadastrar. Confira se a API está rodando.');
    }
  };

  return (
    <>
      <Header />

      <Container>
        <Title>
          A plataforma para você aprender com experts, dominar as principais
          tecnologias e entrar mais rápido nas empresas mais desejadas.
        </Title>
        <Wrapper>
          <TitleCadastro>Comece agora grátis</TitleCadastro>
          <SubtitleCadastro>Crie sua conta e make the change._</SubtitleCadastro>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              name="nome"
              control={control}
              placeholder="Nome completo"
              aria-label="Nome completo"
              autoComplete="name"
              leftIcon={<MdPerson />}
            />
            <Input
              name="email"
              control={control}
              type="email"
              placeholder="E-mail"
              aria-label="E-mail"
              autoComplete="email"
              leftIcon={<MdEmail />}
            />
            <Input
              name="senha"
              control={control}
              type="password"
              placeholder="Senha"
              aria-label="Senha"
              autoComplete="new-password"
              leftIcon={<MdLock />}
            />
            <Button title="Criar minha conta" variant="secondary" />
          </form>

          <Terms>
            Ao clicar em “Criar minha conta”, declaro que aceito as Políticas
            de Privacidade e os Termos de Uso da DIO.
          </Terms>
          <LoginText>
            Já tenho conta. <LoginLink to="/login">Fazer login</LoginLink>
          </LoginText>
        </Wrapper>
      </Container>
    </>
  );
};

export { Cadastro };