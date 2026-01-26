import { useState } from 'react';
import { BotMessageSquareIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, parseInlineStyle } from '@/lib/utils';
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet';
import { PortalContainerProvider } from '@/components/portal-container-context';
import ChatWidget from '@/components/chat-widget/chat-widget';

interface AppProps {
  buttonStyle?: string;
  buttonClass?: string;
  dark?: boolean;
}

function App({ buttonStyle, buttonClass, dark }: AppProps) {
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(
    null
  );

  return (
    <PortalContainerProvider value={portalContainer}>
      <div className={cn(dark && 'dark')} ref={setPortalContainer}>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              className={cn(
                'fixed right-4 bottom-4 z-1000 rounded-full bg-violet-600 text-white hover:bg-violet-700',
                buttonClass
              )}
              style={buttonStyle ? parseInlineStyle(buttonStyle) : undefined}
              variant="default"
              size="icon-xl"
            >
              <BotMessageSquareIcon />
            </Button>
          </SheetTrigger>
          <SheetContent className="md:max-w-1/3" showCloseButton={false}>
            <ChatWidget />
          </SheetContent>
        </Sheet>
      </div>
    </PortalContainerProvider>
  );
}

export default App;
