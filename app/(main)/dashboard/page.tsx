import StockDataTable from "@/components/dashboard/StockDataTable";
import ProductDataTable from "@/components/dashboard/ProductDataTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <Tabs defaultValue="products" className="mt-6">
        <TabsList>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="stock">Stock</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        <TabsContent value="products">
          <ProductDataTable />
        </TabsContent>
        <TabsContent value="stock">
          <StockDataTable />
        </TabsContent>
        <TabsContent value="analytics">
          <p>Analytics charts will go here.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
