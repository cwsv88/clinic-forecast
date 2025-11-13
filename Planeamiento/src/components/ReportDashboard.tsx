import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, DollarSign, Users, Target, Calendar, Activity } from "lucide-react";

const monthlyPerformance = [
  { month: "Ene", ingresos: 45000, meta: 49000 },
  { month: "Feb", ingresos: 52000, meta: 49000 },
  { month: "Mar", ingresos: 64729, meta: 49000 },
  { month: "Abr", ingresos: 58000, meta: 49000 },
  { month: "May", ingresos: 61000, meta: 49000 },
  { month: "Jun", ingresos: 67000, meta: 49000 },
];

const marketingChannels = [
  { name: "Recomendaciones", value: 148, color: "#3b82f6" },
  { name: "TikTok", value: 115, color: "#8b5cf6" },
  { name: "Página Web", value: 48, color: "#10b981" },
  { name: "Instagram", value: 27, color: "#f59e0b" },
  { name: "Otros", value: 32, color: "#6b7280" },
];

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#6b7280"];

export function ReportDashboard() {
  const ingresoMesActual = 64729;
  const metaMensual = 49000;
  const porcentajeMeta = ((ingresoMesActual / metaMensual) * 100).toFixed(1);
  const pacientesNuevos = 23;
  const porcentajeCompromiso = 83;

  return (
    <div className="space-y-6">
      <div>
        <h2>Panel de Control</h2>
        <p className="text-gray-600">Resumen de resultados y métricas clave</p>
      </div>

      {/* Tarjetas de métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ingresos del Mes</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${ingresoMesActual.toLocaleString()}</div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />
              {porcentajeMeta}% de la meta
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pacientes Nuevos</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{pacientesNuevos}</div>
            <p className="text-xs text-gray-600 mt-1">Este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">% Compromiso</CardTitle>
            <Target className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{porcentajeCompromiso}%</div>
            <p className="text-xs text-gray-600 mt-1">Asistencia a citas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Meta Mensual</CardTitle>
            <Activity className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${metaMensual.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Objetivo Plata</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ingresos vs Meta Mensual</CardTitle>
            <CardDescription>Últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="ingresos" fill="#10b981" name="Ingresos" />
                <Bar dataKey="meta" fill="#d1d5db" name="Meta" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución de Pacientes Nuevos</CardTitle>
            <CardDescription>Por canal de marketing</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={marketingChannels}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {marketingChannels.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tendencia de ingresos */}
      <Card>
        <CardHeader>
          <CardTitle>Tendencia de Ingresos</CardTitle>
          <CardDescription>Evolución mensual de ingresos</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ingresos" stroke="#3b82f6" strokeWidth={2} name="Ingresos" />
              <Line type="monotone" dataKey="meta" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Meta" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Resumen por canal */}
      <Card>
        <CardHeader>
          <CardTitle>Rendimiento por Canal de Marketing</CardTitle>
          <CardDescription>Pacientes adquiridos por fuente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {marketingChannels.map((channel, index) => {
              const total = marketingChannels.reduce((sum, c) => sum + c.value, 0);
              const percentage = ((channel.value / total) * 100).toFixed(1);
              return (
                <div key={channel.name} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">{channel.name}</span>
                      <span className="text-sm">{channel.value} pacientes ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: COLORS[index],
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
