"use client";
import { SignInMessage } from "../../components/SignInMessage";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/ui/components/accordion/Accordion";
import { useAppSelector } from "@/state/hooks";
import PageContainer from "../../components/PageContainer";
import { useEffect, useState } from "react";
import { ErrorResponseType, FarmProfileClientViewType } from "@/lib/types";
import { getFarmById } from "../../api/controller/farmApi";
import StarredFarmCard from "../../components/StarredFarmCard";

export default function SavedFarmsPage() {
  const user = useAppSelector((state) => state.user);
  const [fetchedSavedFarms, setFetchedSavedFarms] = useState<
    FarmProfileClientViewType[]
  >([]);

  useEffect(() => {
    // Fetch the farm data for each saved farm.
    const fetchSavedFarms = async () => {
      if (!user.signedIn) return;

      const savedFarms = user.saved_farms;
      const farmPromises = savedFarms.map(async (farmId) => {
        const response = await getFarmById({ farm_id: farmId });
        if (!response.ok) {
          console.error((response as ErrorResponseType).error);
          return null;
        }
        return response.data as FarmProfileClientViewType;
      });

      const farms = await Promise.all(farmPromises);
      const validFarms = farms.filter(
        (farm) => farm !== null
      ) as FarmProfileClientViewType[];
      setFetchedSavedFarms(validFarms);
    };
    fetchSavedFarms();
  }, [user]);

  return (
    <PageContainer>
      <h1 className="text-4xl font-bold text-center">Saved Farms</h1>
      {user.signedIn ? (
        <div className="flex flex-col w-full p-8 max-w-4xl">
          <ul>
            {fetchedSavedFarms.length > 0 ? (
              fetchedSavedFarms.map((farm, index) => {
                return (
                  <Accordion
                    key={index}
                    type="single"
                    collapsible
                    className="w-full"
                  >
                    <AccordionItem value="item-1 w-full">
                      <AccordionTrigger>
                        <li>{farm.name}</li>
                      </AccordionTrigger>
                      <AccordionContent>
                        <StarredFarmCard farm={farm} />
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                );
              })
            ) : (
              <p className="p-4">You have no saved farms</p>
            )}
          </ul>
        </div>
      ) : (
        <SignInMessage />
      )}
    </PageContainer>
  );
}
