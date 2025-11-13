import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Users, Target } from "lucide-react";

// Datos de ejemplo para demostración
const monthlyData = [
  {
    month: "Enero",
    ingresos: 45000,
    egresos: 32000,
    pacientesNuevos: 16,
    citasAsistidas: 310,
    citasAgendadas: 380,
    porcentajeCompromiso: 82,
  },
  {
    month: "Febrero",
    ingresos: 52000,
    egresos: 35000,
    pacientesNuevos: 19,
    citasAsistidas: 340,
    citasAgendadas: 400,
    porcentajeCompromiso: 85,
  },
  {
    month: "Marzo",
    ingresos: 64729,
    egresos: 38000,
    pacientesNuevos: 23,
    citasAsistidas: 432,
    citasAgendadas: 520,
    porcentajeCompromiso: 83,
  },
  {
    month: "Abril",
    ingresos: 58000,
    egresos: 36000,
    pacientesNuevos: 21,
    citasAsistidas: 380,
    citasAgendadas: 450,
    porcentajeCompromiso: 84,
  },
  {
    month: "Mayo",
    ingresos: 61000,
    egresos: 37000,
    pacientesNuevos: 24,
    citasAsistidas: 410,
    citasAgendadas: 480,
    porcentajeCompromiso: 85,
  },
  {
    month: "Junio",
    ingresos: 67000,
    egresos: 40000,
    pacientesNuevos: 27,
    citasAsistidas: 450,
    citasAgendadas: 520,
    porcentajeCompromiso: 87,
  },
];

const marketingData = [
  { canal: "TikTok", enero: 16, febrero: 18, marzo: 14, abril: 20, mayo: 22, junio: 25 },
  { canal: "Página Web", enero: 4, febrero: 5, marzo: 8, abril: 6, mayo: 7, junio: 9 },
  { canal: "Instagram", enero: 1, febrero: 2, marzo: 4, abril: 3, mayo: 4, junio: 5 },
  { canal: "Recomendaciones", enero: 23, febrero: 25, marzo: 21, abril: 28, mayo: 30, junio: 32 },
];

export function HistoricalView() {
  const totalIngresos = monthlyData.reduce((sum, m) => sum + m.ingresos, 0);
  const totalEgresos = monthlyData.reduce((sum, m) => sum + m.egresos, 0);
  const beneficioTotal = totalIngresos - totalEgresos;
  const promedioCompromiso = (
    monthlyData.reduce((sum, m) => sum + m.porcentajeCompromiso, 0) / monthlyData.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h2>Vista Histórica</h2>
        <p className="text-gray-600">Comparación de ingresos y egresos en todos los meses</p>
      </div>

      {/* Métricas totales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalIngresos.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Últimos 6 meses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Egresos Totales</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalEgresos.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Últimos 6 meses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Beneficio Neto</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">${beneficioTotal.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Últimos 6 meses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Compromiso Promedio</CardTitle>
            <Target className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{promedioCompromiso}%</div>
            <p className="text-xs text-gray-600 mt-1">Asistencia a citas</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráfico de ingresos vs egresos */}
      <Card>
        <CardHeader>
          <CardTitle>Ingresos vs Egresos Mensuales</CardTitle>
          <CardDescription>Comparación mensual de flujo de efectivo</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="ingresos" fill="#10b981" name="Ingresos" />
              <Bar dataKey="egresos" fill="#ef4444" name="Egresos" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tendencia de pacientes nuevos */}
        <Card>
          <CardHeader>
            <CardTitle>Pacientes Nuevos por Mes</CardTitle>
            <CardDescription>Evolución de adquisición de pacientes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="pacientesNuevos"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Pacientes Nuevos"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Porcentaje de compromiso */}
        <Card>
          <CardHeader>
            <CardTitle>Porcentaje de Compromiso</CardTitle>
            <CardDescription>Asistencia a citas agendadas</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[70, 100]} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="porcentajeCompromiso"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  name="% Compromiso"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabla comparativa */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen Comparativo Mensual</CardTitle>
          <CardDescription>Todos los datos en una vista</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mes</TableHead>
                  <TableHead className="text-right">Ingresos</TableHead>
                  <TableHead className="text-right">Egresos</TableHead>
                  <TableHead className="text-right">Beneficio</TableHead>
                  <TableHead className="text-right">Pacientes Nuevos</TableHead>
                  <TableHead className="text-right">% Compromiso</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthlyData.map((data) => (
                  <TableRow key={data.month}>
                    <TableCell>{data.month}</TableCell>
                    <TableCell className="text-right text-green-600">
                      ${data.ingresos.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right text-red-600">
                      ${data.egresos.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      ${(data.ingresos - data.egresos).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">{data.pacientesNuevos}</TableCell>
                    <TableCell className="text-right">{data.porcentajeCompromiso}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Rendimiento por canal de marketing */}
      <Card>
        <CardHeader>
          <CardTitle>Pacientes Nuevos por Canal de Marketing</CardTitle>
          <CardDescription>Comparación mensual por fuente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Canal</TableHead>
                  <TableHead className="text-right">Enero</TableHead>
                  <TableHead className="text-right">Febrero</TableHead>
                  <TableHead className="text-right">Marzo</TableHead>
                  <TableHead className="text-right">Abril</TableHead>
                  <TableHead className="text-right">Mayo</TableHead>
                  <TableHead className="text-right">Junio</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {marketingData.map((canal) => {
                  const total = canal.enero + canal.febrero + canal.marzo + canal.abril + canal.mayo + canal.junio;
                  return (
                    <TableRow key={canal.canal}>
                      <TableCell>{canal.canal}</TableCell>
                      <TableCell className="text-right">{canal.enero}</TableCell>
                      <TableCell className="text-right">{canal.febrero}</TableCell>
                      <TableCell className="text-right">{canal.marzo}</TableCell>
                      <TableCell className="text-right">{canal.abril}</TableCell>
                      <TableCell className="text-right">{canal.mayo}</TableCell>
                      <TableCell className="text-right">{canal.junio}</TableCell>
                      <TableCell className="text-right">{total}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
