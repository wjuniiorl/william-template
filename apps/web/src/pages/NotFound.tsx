import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid place-items-center min-h-[60vh] text-center">
      <div className="space-y-3">
        <p className="text-7xl font-bold text-muted-foreground/40">404</p>
        <h1 className="text-2xl font-semibold">Página não encontrada</h1>
        <p className="text-sm text-muted-foreground">A rota que você tentou não existe.</p>
        <Button asChild>
          <Link to="/">Voltar para o dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
