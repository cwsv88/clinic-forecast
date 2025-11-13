import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { DollarSign, TrendingUp, TrendingDown, CreditCard } from "lucide-react";

const monthlyData = [
  { month: "Ene", ingresos: 45000, gastos: 32000, beneficio: 13000 },
  { month: "Feb", ingresos: 52000, gastos: 35000, beneficio: 17000 },
  { month: "Mar", ingresos: 48000, gastos: 33000, beneficio: 15000 },
  { month: "Abr", ingresos: 61000, gastos: 38000, beneficio: 23000 },
  { month: "May", ingresos: 55000, gastos: 36000, beneficio: 19000 },
  { month: "Jun", ingresos: 67000, gastos: 40000, beneficio: 27000 },
];

interface Transaction {
  id: number;
  date: string;
  description: string;
  type: "Ingreso" | "Gasto";
  category: string;
  amount: number;
}

const recentTransactions: Transaction[] = [
  { id: 1, date: "2025-11-12", description: "Venta productos electrónicos", type: "Ingreso", category: "Ventas", amount: 1299.99 },
  { id: 2, date: "2025-11-12", description: "Pago nómina empleados", type: "Gasto", category: "Recursos Humanos", amount: -8500.00 },
  { id: 3, date: "2025-11-11", description: "Venta accesorios oficina", type: "Ingreso", category: "Ventas", amount: 449.99 },
  { id: 4, date: "2025-11-11", description: "Compra inventario", type: "Gasto", category: "Inventario", amount: -3200.00 },
  { id: 5, date: "2025-11-10", description: "Pago servicios internet", type: "Gasto", category: "Servicios", amount: -89.99 },
  { id: 6, date: "2025-11-10", description: "Venta productos varios", type: "Ingreso", category: "Ventas", amount: 899.97 },
];

export function Finance() {
  const totalIngresos = monthlyData[monthlyData.length - 1].ingresos;
  const totalGastos = monthlyData[monthlyData.length - 1].gastos;
  const beneficioNeto = monthlyData[monthlyData.length - 1].beneficio;
  const margenBeneficio = ((beneficioNeto / totalIngresos) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h2>Finanzas</h2>
        <p className="text-gray-600">Reportes financieros y contabilidad</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ingresos del Mes</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalIngresos.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">+22% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Gastos del Mes</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalGastos.toLocaleString()}</div>
            <p className="text-xs text-red-600 mt-1">+11% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Beneficio Neto</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${beneficioNeto.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">+42% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Margen de Beneficio</CardTitle>
            <CreditCard className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{margenBeneficio}%</div>
            <p className="text-xs text-gray-600 mt-1">Saludable</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Flujo de Caja</CardTitle>
            <CardDescription>Ingresos y gastos mensuales</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="ingresos" fill="#10b981" name="Ingresos" />
                <Bar dataKey="gastos" fill="#ef4444" name="Gastos" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tendencia de Beneficio</CardTitle>
            <CardDescription>Beneficio neto por mes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="beneficio" stroke="#3b82f6" strokeWidth={2} name="Beneficio" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transacciones Recientes</CardTitle>
          <CardDescription>Últimas operaciones financieras</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Monto</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>{new Date(transaction.date).toLocaleDateString("es-ES")}</TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>{transaction.category}</TableCell>
                    <TableCell>
                      <Badge
                        className={transaction.type === "Ingreso" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                        variant="secondary"
                      >
                        {transaction.type}
                      </Badge>
                    </TableCell>
                    <TableCell className={`text-right ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                      ${Math.abs(transaction.amount).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
