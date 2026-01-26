import { Button } from "@/components/ui/button";

  
function App({
  initialMessage = 'Hello, world!',
}: {
  initialMessage?: string;
}) {
  const handleClick = () => {
    console.log('Button clicked');
  };

  return (
    <div className="p-4">
      <h1 className="border-b border-dashed border-blue-500 pb-2.5 text-xl">
        {initialMessage}
      </h1>
      <Button onClick={handleClick}>Click me???</Button>
    </div>
  );
}

export default App;
