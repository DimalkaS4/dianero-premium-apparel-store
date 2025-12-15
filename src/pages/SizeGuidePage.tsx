import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
const mensSizes = [
  { size: 'S', chest: '36-38"', length: '28"' },
  { size: 'M', chest: '39-41"', length: '29"' },
  { size: 'L', chest: '42-44"', length: '30"' },
  { size: 'XL', chest: '45-48"', length: '31"' },
  { size: 'XXL', chest: '49-52"', length: '32"' },
];
const womensSizes = [
  { size: 'XS', chest: '32-33"', length: '25"' },
  { size: 'S', chest: '34-35"', length: '26"' },
  { size: 'M', chest: '36-37"', length: '27"' },
  { size: 'L', chest: '38-40"', length: '28"' },
  { size: 'XL', chest: '41-43"', length: '29"' },
];
export function SizeGuidePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Size Guide</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Find your perfect fit. Our t-shirts are designed for a modern, comfortable fit.
          </p>
        </div>
        <Tabs defaultValue="men" className="w-full max-w-3xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="men">Men's T-Shirts</TabsTrigger>
            <TabsTrigger value="women">Women's T-Shirts</TabsTrigger>
          </TabsList>
          <TabsContent value="men">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Size</TableHead>
                  <TableHead>Chest (in)</TableHead>
                  <TableHead>Length (in)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mensSizes.map((row) => (
                  <TableRow key={row.size}>
                    <TableCell className="font-medium">{row.size}</TableCell>
                    <TableCell>{row.chest}</TableCell>
                    <TableCell>{row.length}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="women">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Size</TableHead>
                  <TableHead>Chest (in)</TableHead>
                  <TableHead>Length (in)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {womensSizes.map((row) => (
                  <TableRow key={row.size}>
                    <TableCell className="font-medium">{row.size}</TableCell>
                    <TableCell>{row.chest}</TableCell>
                    <TableCell>{row.length}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-center mb-6">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I measure my chest?</AccordionTrigger>
              <AccordionContent>
                Wrap a measuring tape around the fullest part of your chest, under your armpits. Keep the tape level and snug, but not tight.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What if I'm between sizes?</AccordionTrigger>
              <AccordionContent>
                If you prefer a slimmer fit, we recommend sizing down. For a more relaxed fit, size up. Our modal blend tees have more stretch than our 100% cotton options.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Do the t-shirts shrink?</AccordionTrigger>
              <AccordionContent>
                Our t-shirts are pre-shrunk to minimize shrinkage. However, we recommend washing in cold water and tumble drying on low to best preserve the size and quality of the garment.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}