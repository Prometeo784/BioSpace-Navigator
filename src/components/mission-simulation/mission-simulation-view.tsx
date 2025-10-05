"use client";

import { simulateMission, SimulateMissionOutput } from "@/ai/flows/simulate-mission";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, TestTubeDiagonal } from "lucide-react";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const simulationSchema = z.object({
    missionType: z.enum(['plant-cultivation', 'microbiome-monitoring']),
    location: z.enum(['mars', 'iss', 'moon']),
    durationDays: z.coerce.number().int().positive(),
});

type SimulationFormValues = z.infer<typeof simulationSchema>;

export function MissionSimulationView() {
    const [result, setResult] = useState<SimulateMissionOutput | null>(null);
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const form = useForm<SimulationFormValues>({
        resolver: zodResolver(simulationSchema),
        defaultValues: {
            missionType: 'plant-cultivation',
            location: 'mars',
            durationDays: 30,
        },
    });

    const onSubmit = async (data: SimulationFormValues) => {
        setLoading(true);
        setResult(null);
        try {
            const res = await simulateMission({
                ...data,
                variables: ['radiation', 'temperature', 'connectivity'] 
            });
            setResult(res);
        } catch (error) {
            console.error(error);
            toast({
                title: "Error",
                description: "Failed to run simulation. Please try again.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline">
                        <TestTubeDiagonal className="text-primary" />
                        Mission Simulator
                    </CardTitle>
                    <CardDescription>
                        Generate synthetic biological and environmental data under simulated space conditions.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <div className="space-y-2">
                            <Label htmlFor="missionType">Mission Type</Label>
                            <Controller
                                name="missionType"
                                control={form.control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={loading}>
                                        <SelectTrigger id="missionType">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="plant-cultivation">Plant Cultivation</SelectItem>
                                            <SelectItem value="microbiome-monitoring">Microbiome Monitoring</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Controller
                                name="location"
                                control={form.control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={loading}>
                                        <SelectTrigger id="location">
                                            <SelectValue placeholder="Select location" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="mars">Mars</SelectItem>
                                            <SelectItem value="iss">ISS</SelectItem>
                                            <SelectItem value="moon">Moon</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="durationDays">Duration (Days)</Label>
                            <Input id="durationDays" type="number" {...form.register('durationDays')} disabled={loading} />
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : "Run Simulation"}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {loading && (
                <Card>
                    <CardHeader>
                        <CardTitle>Simulation in Progress...</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-32 w-full" />
                    </CardContent>
                </Card>
            )}

            {result && !loading && (
                <div className="flex flex-col gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Simulation Complete: {result.simulationId}</CardTitle>
                            <CardDescription>{result.summary}</CardDescription>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Generated Synthetic Data</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                readOnly
                                value={result.syntheticData}
                                className="h-80 font-code bg-muted/50"
                            />
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
