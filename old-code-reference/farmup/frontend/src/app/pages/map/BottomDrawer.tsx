import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
  DrawerFooter,
  DrawerClose,
  DrawerTitle,
} from "@/ui/components/drawer/Drawer";
import { Button } from "@/ui/components/button/Button";
import { ScrollArea } from "@/ui/components/scroll-area/ScrollArea";
import StarredFarmCard from "../../components/StarredFarmCard";
import { FarmProfileClientViewType } from "@/shared/types";

function BottomDrawer({
  farms,
  triggerButton,
}: {
  farms: FarmProfileClientViewType[];
  triggerButton: React.ReactNode;
}) {

  return (
    <Drawer modal={false}>
      <DrawerTitle>Farms</DrawerTitle>
      <DrawerTrigger asChild className="w-auto flex justify-center">
        {triggerButton}
      </DrawerTrigger>
      <DrawerContent className="w-full text-sm">
        <div className="mx-auto w-full">
          <ScrollArea className="p-4 max-h-[60vh] overflow-auto w-full">
            {farms.map((farm, key) => (
              <StarredFarmCard key={key} farm={farm}/>
            ))}
          </ScrollArea>
          <DrawerFooter>
            <DrawerClose asChild>
              <div className="flex justify-center">
                <Button className="w-full max-w-[600px] px-8" variant="default">
                  Close
                </Button>
              </div>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export default BottomDrawer;
