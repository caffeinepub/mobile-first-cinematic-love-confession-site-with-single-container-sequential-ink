import { Button } from '@/components/ui/button';

interface KissButtonProps {
  onClick: () => void;
}

export default function KissButton({ onClick }: KissButtonProps) {
  return (
    <div className="kiss-button-container">
      <Button
        onClick={onClick}
        className="kiss-button"
        size="lg"
      >
        Press here for a kiss 💋
      </Button>
    </div>
  );
}
