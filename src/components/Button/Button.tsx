import React from 'react';
import styled from 'styled-components';
import styles from './Button.module.scss';

const StyledButton = styled.button`
  padding: 0.5rem 1rem;
  background-color: #007bff;
  color: white;
  border: none;
`;

export interface ButtonProps {
  label: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ label, onClick }) => (
  <StyledButton className={styles.button} onClick={onClick}>
    {label}
  </StyledButton>
);
