
import { useEffect, useState } from "react"
import { toast } from "sonner"
import {
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from "@dnd-kit/core"
import {
    arrayMove,
} from "@dnd-kit/sortable"
import { isSameDay } from "date-fns"

export function useTarefas() {
    const sensors = useSensors(useSensor(PointerSensor));
    const [tarefas, setTarefas] = useState<any[]>([]);

    useEffect(() => {
        const tarefasSalvas = localStorage.getItem("tarefas");

        if (tarefasSalvas) {
            const parsed = JSON.parse(tarefasSalvas);

            parsed.forEach((element: any) => {
                if (!isSameDay(new Date(element.data), new Date()) && element.check) {
                    handleDeleteTarefa(element.id);
                }

            });
            setTarefas(parsed)
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("tarefas", JSON.stringify(tarefas));
    }, [tarefas]);

    function handleAddTarefa(tarefa: any) {
        if (tarefas.length == 6) {
            toast.error("Limite máximo de 6 tarefas atingido!", {
                description: "Você já adicionou 6 tarefas.",
                position: "top-center",
                action: {
                    label: "Fechar",
                    onClick: () => toast.dismiss(),
                },
            })
            return;
        }
        setTarefas(prev => [
            ...prev,
            {
                id: crypto.randomUUID(),
                data: new Date(),
                titulo: tarefa,
                check: false
            }
        ]);
    }

    function handleCheckTarefa(id: number) {
        setTarefas(prev => prev.map((item) => item.id === id ? { ...item, check: !item.check } : item));
    }

    function handleDeleteTarefa(id: number) {
        setTarefas(prev => prev.filter((item) => item.id !== id));
    }

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event
        if (!over || active.id === over.id) return

        setTarefas(prev => {
            const oldIndex = prev.findIndex(t => t.id === active.id)
            const newIndex = prev.findIndex(t => t.id === over.id)
            return arrayMove(prev, oldIndex, newIndex)
        })
    }

    return {
        sensors,
        tarefas,
        handleAddTarefa,
        handleCheckTarefa,
        handleDeleteTarefa,
        handleDragEnd
    }
}