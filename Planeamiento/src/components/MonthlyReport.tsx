import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Save, Calendar } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface MonthlyData {
  month: string;
  year: string;
  ingresos: {
    metaAnual: number;
    ingresosALaFecha: number;
    metaMensualBronce: number;
    metaMensualPlata: number;
    metaMensualOro: number;
  };
  publicidad: {
    meta: number;
    presupuesto: number;
  };
  agenciaMarketing: {
    tiktok: { vinieron: number; quedaron: number; pagaron: number; invirtio: number };
    paginaWeb: { vinieron: number; quedaron: number; pagaron: number; invirtio: number };
    instagram: { vinieron: number; quedaron: number; pagaron: number; invirtio: number };
    letrero: { vinieron: number; quedaron: number; pagaron: number; invirtio: number };
    recomendaciones: { vinieron: number; quedaron: number; pagaron: number; invirtio: number };
    correoDirecto: { vinieron: number; quedaron: number; pagaron: number; invirtio: number };
    otros: { vinieron: number; quedaron: number; pagaron: number; invirtio: number };
  };
  compromisoPacientes: {
    citasAgendadas: number;
    citasAsistidas: number;
  };
  efectividadVentasClinica: {
    diagnosticosRealizados: number;
    iniciaronTratamiento: number;
    pagaronTxIntegral: number;
  };
  ocupacion: {
    horasDisponibles: number;
    horasOcupadas: number;
  };
}

const months = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const years = ["2024", "2025", "2026"];

export function MonthlyReport() {
  const [selectedMonth, setSelectedMonth] = useState(months[new Date().getMonth()]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  
  const [formData, setFormData] = useState<MonthlyData>({
    month: selectedMonth,
    year: selectedYear,
    ingresos: {
      metaAnual: 0,
      ingresosALaFecha: 0,
      metaMensualBronce: 43000,
      metaMensualPlata: 49000,
      metaMensualOro: 59000,
    },
    publicidad: {
      meta: 0,
      presupuesto: 0,
    },
    agenciaMarketing: {
      tiktok: { vinieron: 0, quedaron: 0, pagaron: 0, invirtio: 0 },
      paginaWeb: { vinieron: 0, quedaron: 0, pagaron: 0, invirtio: 0 },
      instagram: { vinieron: 0, quedaron: 0, pagaron: 0, invirtio: 0 },
      letrero: { vinieron: 0, quedaron: 0, pagaron: 0, invirtio: 0 },
      recomendaciones: { vinieron: 0, quedaron: 0, pagaron: 0, invirtio: 0 },
      correoDirecto: { vinieron: 0, quedaron: 0, pagaron: 0, invirtio: 0 },
      otros: { vinieron: 0, quedaron: 0, pagaron: 0, invirtio: 0 },
    },
    compromisoPacientes: {
      citasAgendadas: 0,
      citasAsistidas: 0,
    },
    efectividadVentasClinica: {
      diagnosticosRealizados: 0,
      iniciaronTratamiento: 0,
      pagaronTxIntegral: 0,
    },
    ocupacion: {
      horasDisponibles: 0,
      horasOcupadas: 0,
    },
  });

  const handleSave = () => {
    // Aquí se guardaría en la base de datos
    toast.success(`Reporte de ${selectedMonth} ${selectedYear} guardado exitosamente`);
  };

  const updateIngresos = (field: keyof typeof formData.ingresos, value: string) => {
    setFormData({
      ...formData,
      ingresos: { ...formData.ingresos, [field]: parseFloat(value) || 0 },
    });
  };

  const updatePublicidad = (field: keyof typeof formData.publicidad, value: string) => {
    setFormData({
      ...formData,
      publicidad: { ...formData.publicidad, [field]: parseFloat(value) || 0 },
    });
  };

  const updateAgencia = (
    canal: keyof typeof formData.agenciaMarketing,
    field: string,
    value: string
  ) => {
    setFormData({
      ...formData,
      agenciaMarketing: {
        ...formData.agenciaMarketing,
        [canal]: { ...formData.agenciaMarketing[canal], [field]: parseFloat(value) || 0 },
      },
    });
  };

  const porcentajeCompromiso = formData.compromisoPacientes.citasAgendadas > 0
    ? ((formData.compromisoPacientes.citasAsistidas / formData.compromisoPacientes.citasAgendadas) * 100).toFixed(0)
    : 0;

  const porcentajeOcupacion = formData.ocupacion.horasDisponibles > 0
    ? ((formData.ocupacion.horasOcupadas / formData.ocupacion.horasDisponibles) * 100).toFixed(0)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start flex-wrap gap-4">
        <div>
          <h2>Registro Mensual</h2>
          <p className="text-gray-600">Captura los datos del mes</p>
        </div>
        <div className="flex gap-3 items-end flex-wrap">
          <div>
            <Label>Mes</Label>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month} value={month}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Año</Label>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-[100px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleSave} className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            Guardar Reporte
          </Button>
        </div>
      </div>

      <Tabs defaultValue="ingresos" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="ingresos">Ingresos</TabsTrigger>
          <TabsTrigger value="marketing">Marketing</TabsTrigger>
          <TabsTrigger value="pacientes">Pacientes</TabsTrigger>
          <TabsTrigger value="efectividad">Efectividad</TabsTrigger>
          <TabsTrigger value="ocupacion">Ocupación</TabsTrigger>
        </TabsList>

        <TabsContent value="ingresos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ingresos y Metas</CardTitle>
              <CardDescription>Registro de ingresos del mes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="metaAnual">Meta Anual</Label>
                  <Input
                    id="metaAnual"
                    type="number"
                    value={formData.ingresos.metaAnual}
                    onChange={(e) => updateIngresos("metaAnual", e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="ingresosALaFecha">Ingresos a la Fecha</Label>
                  <Input
                    id="ingresosALaFecha"
                    type="number"
                    value={formData.ingresos.ingresosALaFecha}
                    onChange={(e) => updateIngresos("ingresosALaFecha", e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="border-t pt-4 mt-4">
                <h4 className="mb-3">Meta Mensual</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="metaBronce">Bronce</Label>
                    <Input
                      id="metaBronce"
                      type="number"
                      value={formData.ingresos.metaMensualBronce}
                      onChange={(e) => updateIngresos("metaMensualBronce", e.target.value)}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="metaPlata">Plata</Label>
                    <Input
                      id="metaPlata"
                      type="number"
                      value={formData.ingresos.metaMensualPlata}
                      onChange={(e) => updateIngresos("metaMensualPlata", e.target.value)}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="metaOro">Oro</Label>
                    <Input
                      id="metaOro"
                      type="number"
                      value={formData.ingresos.metaMensualOro}
                      onChange={(e) => updateIngresos("metaMensualOro", e.target.value)}
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Publicidad (Pacientes de Primera Vez)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="metaPublicidad">Meta</Label>
                  <Input
                    id="metaPublicidad"
                    type="number"
                    value={formData.publicidad.meta}
                    onChange={(e) => updatePublicidad("meta", e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="presupuesto">Presupuesto</Label>
                  <Input
                    id="presupuesto"
                    type="number"
                    value={formData.publicidad.presupuesto}
                    onChange={(e) => updatePublicidad("presupuesto", e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marketing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Agencia de Marketing</CardTitle>
              <CardDescription>Seguimiento por canal de marketing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {(Object.keys(formData.agenciaMarketing) as Array<keyof typeof formData.agenciaMarketing>).map((canal) => {
                  const labels: Record<string, string> = {
                    tiktok: "TikTok",
                    paginaWeb: "Página Web",
                    instagram: "Instagram",
                    letrero: "Letrero",
                    recomendaciones: "Recomendaciones",
                    correoDirecto: "Correo Directo",
                    otros: "Otros (Alianza)",
                  };
                  
                  return (
                    <div key={canal} className="border rounded-lg p-4 space-y-3">
                      <h4>{labels[canal]}</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div>
                          <Label className="text-xs">Cuántos Vinieron</Label>
                          <Input
                            type="number"
                            value={formData.agenciaMarketing[canal].vinieron}
                            onChange={(e) => updateAgencia(canal, "vinieron", e.target.value)}
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Se Quedaron</Label>
                          <Input
                            type="number"
                            value={formData.agenciaMarketing[canal].quedaron}
                            onChange={(e) => updateAgencia(canal, "quedaron", e.target.value)}
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Cuánto Pagaron</Label>
                          <Input
                            type="number"
                            value={formData.agenciaMarketing[canal].pagaron}
                            onChange={(e) => updateAgencia(canal, "pagaron", e.target.value)}
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Se Invirtió</Label>
                          <Input
                            type="number"
                            value={formData.agenciaMarketing[canal].invirtio}
                            onChange={(e) => updateAgencia(canal, "invirtio", e.target.value)}
                            placeholder="0"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pacientes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Porcentaje de Compromiso de Pacientes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="citasAgendadas">Citas Agendadas</Label>
                  <Input
                    id="citasAgendadas"
                    type="number"
                    value={formData.compromisoPacientes.citasAgendadas}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        compromisoPacientes: {
                          ...formData.compromisoPacientes,
                          citasAgendadas: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="citasAsistidas">Citas Asistidas</Label>
                  <Input
                    id="citasAsistidas"
                    type="number"
                    value={formData.compromisoPacientes.citasAsistidas}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        compromisoPacientes: {
                          ...formData.compromisoPacientes,
                          citasAsistidas: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Porcentaje de Compromiso</p>
                <p className="text-3xl text-blue-600">{porcentajeCompromiso}%</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="efectividad" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Efectividad en Ventas Clínica</CardTitle>
              <CardDescription>Pacientes de primera vez</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="diagnosticos">Diagnósticos Realizados</Label>
                  <Input
                    id="diagnosticos"
                    type="number"
                    value={formData.efectividadVentasClinica.diagnosticosRealizados}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        efectividadVentasClinica: {
                          ...formData.efectividadVentasClinica,
                          diagnosticosRealizados: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="iniciaron">Iniciaron Tratamiento</Label>
                  <Input
                    id="iniciaron"
                    type="number"
                    value={formData.efectividadVentasClinica.iniciaronTratamiento}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        efectividadVentasClinica: {
                          ...formData.efectividadVentasClinica,
                          iniciaronTratamiento: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="pagaron">Pagaron Tx Integral</Label>
                  <Input
                    id="pagaron"
                    type="number"
                    value={formData.efectividadVentasClinica.pagaronTxIntegral}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        efectividadVentasClinica: {
                          ...formData.efectividadVentasClinica,
                          pagaronTxIntegral: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    placeholder="0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ocupacion" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Porcentaje de Ocupación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="horasDisponibles">Horas Disponibles en el Mes</Label>
                  <Input
                    id="horasDisponibles"
                    type="number"
                    value={formData.ocupacion.horasDisponibles}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        ocupacion: {
                          ...formData.ocupacion,
                          horasDisponibles: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="horasOcupadas">Horas Ocupadas</Label>
                  <Input
                    id="horasOcupadas"
                    type="number"
                    value={formData.ocupacion.horasOcupadas}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        ocupacion: {
                          ...formData.ocupacion,
                          horasOcupadas: parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Porcentaje de Ocupación</p>
                <p className="text-3xl text-green-600">{porcentajeOcupacion}%</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
