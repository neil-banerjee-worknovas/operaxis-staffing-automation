import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-lg mx-4 border-2">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="flex flex-col items-center gap-4 mb-6">
            <AlertCircle className="h-16 w-16 text-destructive" data-testid="icon-404" />
            <h1 className="text-4xl font-bold text-foreground" data-testid="text-404-title">404</h1>
            <h2 className="text-xl font-semibold text-muted-foreground">Page Not Found</h2>
          </div>

          <p className="text-muted-foreground mb-8 leading-relaxed" data-testid="text-404-message">
            Sorry, the page you're looking for doesn't exist. It may have been moved, deleted, or you entered the wrong URL.
          </p>
          
          <Link href="/">
            <Button className="gap-2" data-testid="button-back-home">
              <Home className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
