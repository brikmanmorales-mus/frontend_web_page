import './CTAButton.css';

interface CTAButtonProps {
  text?: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
}

const CTAButton = ({ 
  text = 'ASESORÍA PERSONALIZADA', 
  variant = 'primary' 
}: CTAButtonProps) => {
  return (
    <button className={`cta-button cta-button--${variant}`}>
      {text}
    </button>
  );
};

export default CTAButton;

