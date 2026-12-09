import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Demo = () => (
  <Accordion className="max-w-md" multiple>
    <AccordionItem>
      <AccordionTrigger>Unit 1: Greetings</AccordionTrigger>
      <AccordionPanel>Hello, goodbye, please, and thank you.</AccordionPanel>
    </AccordionItem>
    <AccordionItem>
      <AccordionTrigger>Unit 2: Food</AccordionTrigger>
      <AccordionPanel>Order a snack and ask for the bill.</AccordionPanel>
    </AccordionItem>
    <AccordionItem disabled>
      <AccordionTrigger>Unit 3: Travel (locked)</AccordionTrigger>
      <AccordionPanel>Finish Unit 2 to unlock it.</AccordionPanel>
    </AccordionItem>
  </Accordion>
);
