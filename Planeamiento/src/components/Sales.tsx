import { useState } from "react";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, Eye, DollarSign, TrendingUp, ShoppingBag } from "lucide-react";

interface Sale {
  id: number;
  orderNumber: string;
  customer: string;
  date: string;
  total: number;
  status: "Completada" | "Pendiente" | "Cancelada";
  items: number;
}

const initialSales: Sale[] = [
  { id: 1, orderNumber: "ORD-001", customer: "María García", date: "2025-11-10", total: 1549.98, status: "Completada", items: 2 },
  { id: 2, orderNumber: "ORD-002", customer: "Juan Pérez", date: "2025-11-11", total: 299.99, status: "Completada", items: 1 },
  { id: 3, orderNumber: "ORD-003", customer: "Ana López", date: "2025-11-11", total: 899.97, status: "Pendiente", items: 3 },
  { id: 4, orderNumber: "ORD-004", customer: "Carlos Ruiz", date: "2025-11-12", total: 449.99, status: "Completada", items: 1 },
  { id: 5, orderNumber: "ORD-005", customer: "Laura Martín", date: "2025-11-12", total: 1299.99, status: "Pendiente", items: 1 },
];

export function Sales() {
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newSale, setNewSale] = useState({
    customer: "",
    items: "",
    total: "",
  });

  const handleAddSale = () => {
    const sale: Sale = {
      id: sales.length + 1,
      orderNumber: `ORD-${String(sales.length + 1).padStart(3, "0")}`,
      customer: newSale.customer,
      date: new Date().toISOString().split("T")[0],
      total: parseFloat(newSale.total),
      status: "Pendiente",
      items: parseInt(newSale.items),
    };
    setSales([sale, ...sales]);
    setNewSale({ customer: "", items: "", total: "" });
    setIsAddDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completada":
        return "bg-green-100 text-green-800";
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800";
      case "Cancelada":
        return "bg-red-100 text-red-800";
      default:
        return "";
    }
  };

  const totalRevenue = sales.filter((s) => s.status === "Completada").reduce((sum, sale) => sum + sale.total, 0);
  const pendingOrders = sales.filter((s) => s.status === "Pendiente").length;
  const completedOrders = sales.filter((s) => s.status === "Completada").length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2>Ventas</h2>
          <p className="text-gray-600">Gestiona pedidos y facturación</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nueva Venta
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Nueva Venta</DialogTitle>
              <DialogDescription>Registra una nueva orden de venta</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="customer">Cliente</Label>
                <Input
                  id="customer"
                  value={newSale.customer}
                  onChange={(e) => setNewSale({ ...newSale, customer: e.target.value })}
                  placeholder="Nombre del cliente"
                />
              </div>
              <div>
                <Label htmlFor="items">Número de Artículos</Label>
                <Input
                  id="items"
                  type="number"
                  value={newSale.items}
                  onChange={(e) => setNewSale({ ...newSale, items: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="total">Total</Label>
                <Input
                  id="total"
                  type="number"
                  value={newSale.total}
                  onChange={(e) => setNewSale({ ...newSale, total: e.target.value })}
                  placeholder="0.00"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddSale}>Crear Venta</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-gray-600 mt-1">Ventas completadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Órdenes Pendientes</CardTitle>
            <ShoppingBag className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{pendingOrders}</div>
            <p className="text-xs text-gray-600 mt-1">Por procesar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Órdenes Completadas</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{completedOrders}</div>
            <p className="text-xs text-gray-600 mt-1">Este período</p>
          </CardContent>
        </Card>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N° Orden</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Artículos</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sales.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell>{sale.orderNumber}</TableCell>
                <TableCell>{sale.customer}</TableCell>
                <TableCell>{new Date(sale.date).toLocaleDateString("es-ES")}</TableCell>
                <TableCell>{sale.items}</TableCell>
                <TableCell>${sale.total.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(sale.status)} variant="secondary">
                    {sale.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
