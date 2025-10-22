import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";



export default function Home() {
  return (
  <div className="px-4 space-y-8 mt-6">
   <div className="">
    <Button variant="eleveted">
      Hello i am just a Button
    </Button>
   </div>
   <div className="">
    <Checkbox/>
   </div>
   <div className="">
    <Textarea placeholder="please add some placeholder"/>
   </div>
   <div className="">
    <Input placeholder="add you input here " />
   </div>
   <div>
    <Progress value={45}/>
   </div>
  </div>
  );
}
