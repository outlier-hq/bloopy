import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Demo = () => (
  <Accordion className="max-w-md" defaultValue={["xp"]}>
    <AccordionItem value="xp">
      <AccordionTrigger>How do I earn XP?</AccordionTrigger>
      <AccordionPanel>
        Finish a lesson to earn 10 XP. Get every answer right for 5 more.
      </AccordionPanel>
    </AccordionItem>
    <AccordionItem value="streak">
      <AccordionTrigger>What happens if I miss a day?</AccordionTrigger>
      <AccordionPanel>
        Your streak goes back to zero, but your XP and medals stay. Start a new
        streak tomorrow.
      </AccordionPanel>
    </AccordionItem>
    <AccordionItem value="sound">
      <AccordionTrigger>Can I turn off the sounds?</AccordionTrigger>
      <AccordionPanel>
        Yes. Sounds and vibration are off until you turn them on in settings.
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
);
