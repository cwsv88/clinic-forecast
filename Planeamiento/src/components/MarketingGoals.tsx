import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Plus, Edit, Trash2, Target, TrendingUp } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface MarketingGoal {
  id: number;
  canal: string;
  metaMensual: number;
  alcanzado: number;
  presupuesto: number;
  gastado: number;
  mes: string;
}

const initialGoals: MarketingGoal[] = [
  { id: 1, canal: "TikTok", metaMensual: 20, alcanzado: 16, presupuesto: 5000, gastado: 4444, mes: "Noviembre 2025" },
  { id: 2, canal: "Página Web", metaMensual: 10, alcanzado: 8, presupuesto: 2000, gastado: 1500, mes: "Noviembre 2025" },
  { id: 3, canal: "Instagram", metaMensual: 15, alcanzado: 12, presupuesto: 3500, gastado: 3200, mes: "Noviembre 2025" },
  { id: 4, canal: "Recomendaciones", metaMensual: 25, alcanzado: 23, presupuesto: 1000, gastado: 900, mes: "Noviembre 2025" },
  { id: 5, canal: "Letrero", metaMensual: 5, alcanzado: 4, presupuesto: 500, gastado: 350, mes: "Noviembre 2025" },
];

export function MarketingGoals() {
  const [goals, setGoals] = useState<MarketingGoal[]>(initialGoals);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    canal: "",
    metaMensual: "",
    presupuesto: "",
    mes: "Noviembre 2025",
  });

  const handleAddGoal = () => {
    if (!newGoal.canal || !newGoal.metaMensual || !newGoal.presupuesto) {
      toast.error("Por favor completa todos los campos");
      return;
    }

    const goal: MarketingGoal = {
      id: goals.length + 1,
      canal: newGoal.canal,
      metaMensual: parseInt(newGoal.metaMensual),
      alcanzado: 0,
      presupuesto: parseFloat(newGoal.presupuesto),
      gastado: 0,
      mes: newGoal.mes,
    };
    setGoals([...goals, goal]);
    setNewGoal({ canal: "", metaMensual: "", presupuesto: "", mes: "Noviembre 2025" });
    setIsAddDialogOpen(false);
    toast.success("Meta de marketing añadida exitosamente");
  };

  const handleDeleteGoal = (id: number) => {
    setGoals(goals.filter((g) => g.id !== id));
    toast.success("Meta eliminada");
  };

  const totalMeta = goals.reduce((sum, g) => sum + g.metaMensual, 0);
  const totalAlcanzado = goals.reduce((sum, g) => sum + g.alcanzado, 0);
  const totalPresupuesto = goals.reduce((sum, g) => sum + g.presupuesto, 0);
  const totalGastado = goals.reduce((sum, g) => sum + g.gastado, 0);
  const porcentajeAlcance = totalMeta > 0 ? ((totalAlcanzado / totalMeta) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start flex-wrap gap-4">
        <div>
          <h2>Metas de Marketing</h2>
          <p className="text-gray-600">Define y monitorea objetivos por canal</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nueva Meta
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Nueva Meta de Marketing</DialogTitle>
              <DialogDescription>Define objetivos para un canal específico</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="canal">Canal de Marketing</Label>
                <Input
                  id="canal"
                  value={newGoal.canal}
                  onChange={(e) => setNewGoal({ ...newGoal, canal: e.target.value })}
                  placeholder="Ej: TikTok, Instagram, Facebook"
                />
              </div>
              <div>
                <Label htmlFor="metaMensual">Meta Mensual (Pacientes)</Label>
                <Input
                  id="metaMensual"
                  type="number"
                  value={newGoal.metaMensual}
                  onChange={(e) => setNewGoal({ ...newGoal, metaMensual: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="presupuesto">Presupuesto Mensual</Label>
                <Input
                  id="presupuesto"
                  type="number"
                  value={newGoal.presupuesto}
                  onChange={(e) => setNewGoal({ ...newGoal, presupuesto: e.target.value })}
                  placeholder="0.00"
                />
              </div>
              <div>
                <Label htmlFor="mes">Mes</Label>
                <Input
                  id="mes"
                  value={newGoal.mes}
                  onChange={(e) => setNewGoal({ ...newGoal, mes: e.target.value })}
                  placeholder="Noviembre 2025"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddGoal}>Crear Meta</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Resumen general */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Meta Total</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalMeta}</div>
            <p className="text-xs text-gray-600 mt-1">Pacientes esperados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Alcanzado</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{totalAlcanzado}</div>
            <p className="text-xs text-gray-600 mt-1">{porcentajeAlcance}% de la meta</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Presupuesto Total</CardTitle>
            <span className="text-sm">💰</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalPresupuesto.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Asignado</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Gastado</CardTitle>
            <span className="text-sm">💳</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalGastado.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">
              {((totalGastado / totalPresupuesto) * 100).toFixed(0)}% del presupuesto
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progreso general */}
      <Card>
        <CardHeader>
          <CardTitle>Progreso General de Metas</CardTitle>
          <CardDescription>Avance hacia el objetivo mensual total</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Pacientes Alcanzados</span>
              <span className="text-sm">
                {totalAlcanzado} / {totalMeta}
              </span>
            </div>
            <Progress value={parseFloat(porcentajeAlcance.toString())} className="h-3" />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">Presupuesto Utilizado</span>
              <span className="text-sm">
                ${totalGastado.toLocaleString()} / ${totalPresupuesto.toLocaleString()}
              </span>
            </div>
            <Progress value={(totalGastado / totalPresupuesto) * 100} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Tabla de metas por canal */}
      <Card>
        <CardHeader>
          <CardTitle>Metas por Canal de Marketing</CardTitle>
          <CardDescription>Detalle de objetivos y rendimiento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Canal</TableHead>
                  <TableHead>Mes</TableHead>
                  <TableHead className="text-right">Meta</TableHead>
                  <TableHead className="text-right">Alcanzado</TableHead>
                  <TableHead className="text-right">% Logro</TableHead>
                  <TableHead className="text-right">Presupuesto</TableHead>
                  <TableHead className="text-right">Gastado</TableHead>
                  <TableHead className="text-right">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {goals.map((goal) => {
                  const porcentaje = (goal.alcanzado / goal.metaMensual) * 100;
                  const estado =
                    porcentaje >= 100 ? "Completado" : porcentaje >= 75 ? "En progreso" : "Bajo";
                  const colorEstado =
                    porcentaje >= 100
                      ? "bg-green-100 text-green-800"
                      : porcentaje >= 75
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800";

                  return (
                    <TableRow key={goal.id}>
                      <TableCell>{goal.canal}</TableCell>
                      <TableCell>{goal.mes}</TableCell>
                      <TableCell className="text-right">{goal.metaMensual}</TableCell>
                      <TableCell className="text-right">{goal.alcanzado}</TableCell>
                      <TableCell className="text-right">{porcentaje.toFixed(0)}%</TableCell>
                      <TableCell className="text-right">${goal.presupuesto.toLocaleString()}</TableCell>
                      <TableCell className="text-right">${goal.gastado.toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        <Badge className={colorEstado} variant="secondary">
                          {estado}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteGoal(goal.id)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Análisis de rendimiento */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Eficiencia por Canal</CardTitle>
            <CardDescription>Costo por paciente adquirido</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {goals.map((goal) => {
                const costoPromedio = goal.alcanzado > 0 ? goal.gastado / goal.alcanzado : 0;
                return (
                  <div key={goal.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span>{goal.canal}</span>
                    <div className="text-right">
                      <div className="text-sm">${costoPromedio.toFixed(2)}</div>
                      <div className="text-xs text-gray-600">por paciente</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ROI por Canal</CardTitle>
            <CardDescription>Retorno de inversión estimado</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {goals.map((goal) => {
                // Suponiendo un valor promedio de $1000 por paciente
                const ingresoEstimado = goal.alcanzado * 1000;
                const roi = goal.gastado > 0 ? ((ingresoEstimado - goal.gastado) / goal.gastado) * 100 : 0;
                return (
                  <div key={goal.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span>{goal.canal}</span>
                    <div className="text-right">
                      <div className={`text-sm ${roi > 0 ? "text-green-600" : "text-red-600"}`}>
                        {roi > 0 ? "+" : ""}
                        {roi.toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-600">ROI</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
