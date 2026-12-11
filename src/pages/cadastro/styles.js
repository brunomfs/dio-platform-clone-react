import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Container = styled.main`
  width: 90%;
  max-width: 1100px;
  margin: 80px auto 0;
  padding-bottom: 48px;

  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: 64px;

  font-family: 'Open Sans', sans-serif;
  color: #fff;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    margin-top: 40px;
    gap: 32px;
  }
`;

export const Title = styled.h2`
  max-width: 380px;
  margin: 0;
  font-size: 30px;
  line-height: 1.35;
`;

export const Wrapper = styled.div`
  width: 100%;
  max-width: 360px;
`;

export const TitleCadastro = styled.h1`
  margin: 0 0 8px;
  font-size: 30px;
  line-height: 1.2;
`;

export const SubtitleCadastro = styled.p`
  margin: 0 0 24px;
  font-size: 15px;
`;

export const Terms = styled.p`
  margin: 24px 0 0;
  font-size: 14px;
  line-height: 1.5;
`;

export const LoginText = styled.p`
  margin: 10px 0 0;
  font-size: 14px;
  font-weight: 700;
`;

export const LoginLink = styled(Link)`
  color: #23dd7a;
`;