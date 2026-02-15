import React, { useState, useEffect } from 'react';
import { useGetThemeColor, useSetDefaultThemeColor } from '../hooks/useQueries';
import { applyThemeColor } from '../theme/applyThemeColor';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Palette, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { clearAdminSession } from '../admin/auth';

interface AdminThemeSettingsProps {
  onLogout: () => void;
}

const PRESET_COLORS = [
  { name: 'Amber', value: '#e67e22' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Orange', value: '#f97316' },
];

export function AdminThemeSettings({ onLogout }: AdminThemeSettingsProps) {
  const { data: currentThemeColor, isLoading: isLoadingTheme } = useGetThemeColor();
  const setThemeColorMutation = useSetDefaultThemeColor();
  
  const [selectedColor, setSelectedColor] = useState('#e67e22');
  const [customColor, setCustomColor] = useState('#e67e22');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (currentThemeColor) {
      // For now, use default color since we're storing color name
      setSelectedColor('#e67e22');
      setCustomColor('#e67e22');
    }
  }, [currentThemeColor]);

  const handleSaveTheme = async () => {
    try {
      // Apply the color immediately to the UI
      applyThemeColor(selectedColor);
      
      // Save to backend (storing hex color)
      await setThemeColorMutation.mutateAsync(selectedColor);
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to save theme color:', error);
    }
  };

  const handlePresetClick = (color: string) => {
    setSelectedColor(color);
    setCustomColor(color);
  };

  const handleLogout = () => {
    clearAdminSession();
    onLogout();
  };

  if (isLoadingTheme) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Palette className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Admin Panel</h1>
              <p className="text-sm text-muted-foreground">Theme Settings</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {showSuccess && (
          <Alert className="mb-6 border-primary/20 bg-primary/5 animate-in fade-in slide-in-from-top-2">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <AlertDescription className="text-primary">
              Theme color saved successfully! Changes are now live for all users.
            </AlertDescription>
          </Alert>
        )}

        {setThemeColorMutation.isError && (
          <Alert variant="destructive" className="mb-6 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to save theme color. Please try again.
            </AlertDescription>
          </Alert>
        )}

        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-2xl">Customize Theme Color</CardTitle>
            <CardDescription className="text-base">
              Select a primary color for your application. Changes will be applied immediately for all users.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Preset Colors */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Preset Colors</Label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {PRESET_COLORS.map((preset) => (
                  <button
                    key={preset.value}
                    onClick={() => handlePresetClick(preset.value)}
                    className={`group relative aspect-square rounded-lg border-2 transition-all hover:scale-105 ${
                      selectedColor === preset.value
                        ? 'border-foreground shadow-md'
                        : 'border-border hover:border-foreground/50'
                    }`}
                    style={{ backgroundColor: preset.value }}
                    title={preset.name}
                  >
                    {selectedColor === preset.value && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-white drop-shadow-lg" />
                      </div>
                    )}
                    <span className="sr-only">{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Color Picker */}
            <div className="space-y-3">
              <Label htmlFor="custom-color" className="text-base font-medium">
                Custom Color
              </Label>
              <div className="flex gap-3 items-center">
                <div className="relative">
                  <input
                    id="custom-color"
                    type="color"
                    value={customColor}
                    onChange={(e) => {
                      setCustomColor(e.target.value);
                      setSelectedColor(e.target.value);
                    }}
                    className="w-20 h-20 rounded-lg border-2 border-border cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Selected color</p>
                  <p className="text-lg font-mono font-medium">{selectedColor.toUpperCase()}</p>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Preview</Label>
              <div className="p-6 rounded-lg border bg-card space-y-4">
                <div className="flex gap-3 flex-wrap">
                  <Button
                    style={{
                      backgroundColor: selectedColor,
                      color: 'white',
                    }}
                  >
                    Primary Button
                  </Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  This is how buttons and interactive elements will look with your selected color.
                </p>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4 border-t">
              <Button
                onClick={handleSaveTheme}
                disabled={setThemeColorMutation.isPending}
                size="lg"
                className="w-full sm:w-auto"
              >
                {setThemeColorMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Save Theme Color
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t mt-16 py-6 bg-card/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname || 'admin-theme-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

