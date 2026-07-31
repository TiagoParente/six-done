"use client"
import Image from "next/image"
import { TarefaInput } from "@/components/tarefas/tarefa-input"
import { TarefaItem } from "@/components/tarefas/tarefa-item"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { ListCheck, Info, X, ChevronRight } from "lucide-react"
import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { useTarefas } from "@/hooks/useTarefas"

export default function Page() {
  const { tarefas, handleAddTarefa, handleCheckTarefa, handleDeleteTarefa, handleDragEnd, sensors } = useTarefas()

  const rules = [
    {
      title: "Defina 6 tarefas",
      description: "No final de cada dia, escreva as 6 coisas mais importantes que você precisa realizar amanhã. Não escreva mais que 6.",
    },
    {
      title: "Priorize",
      description: "Organize essas 6 tarefas por ordem de importância real.",
    },
    {
      title: "Foque na primeira",
      description: "Amanhã, concentre-se apenas na primeira tarefa. Trabalhe nela até terminar antes de passar para a segunda.",
    },
    {
      title: "Siga a ordem",
      description: "O Six Done garante que apenas o que falta estará aqui amanhã. Suas tarefas concluídas sumirão, deixando espaço para você completar sua lista de 6 novamente.",
    },
    {
      title: "Repita consistentemente",
      description: "Repita este processo todos os dias úteis para manter o foco e a produtividade.",
    },
  ]

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
        <Drawer direction="right">
          <DrawerTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full bg-muted/50 hover:bg-muted transition-colors">
              <Info className="h-5 w-5" />
              <span className="sr-only">Método Ivy Lee</span>
            </Button>
          </DrawerTrigger>
          <DrawerContent className="h-full border-l bg-background/95 backdrop-blur-sm sm:max-w-md">
            <div className="flex flex-col h-full">
              <DrawerHeader className="text-left px-6 pt-8 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <DrawerTitle className="text-2xl font-bold tracking-tight">O Método Ivy Lee</DrawerTitle>
                  <DrawerClose asChild>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <X className="h-4 w-4" />
                    </Button>
                  </DrawerClose>
                </div>
                <DrawerDescription className="text-base text-muted-foreground italic leading-relaxed">
                  "O segredo da produtividade não está em fazer mais, mas em fazer o que é essencial."
                </DrawerDescription>
              </DrawerHeader>

              <div className="px-6 py-2 overflow-y-auto flex-1 h-full custom-scrollbar">
                <div className="grid gap-4 pb-8">
                  {rules.map((rule, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-2xl bg-muted/30 border border-muted/50 hover:bg-muted/40 transition-all group">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors antialiased shadow-sm border border-primary/20">
                        {index + 1}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-lg flex items-center gap-2">
                          {rule.title}
                        </h4>
                        <p className="text-sm text-balance text-muted-foreground leading-relaxed">
                          {rule.description}
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/10 italic text-sm text-primary/80">
                    Dica: No Six Done, suas tarefas concluídas são removidas automaticamente no dia seguinte, mantendo seu foco apenas no que restou.
                  </div>
                </div>
              </div>

              <DrawerFooter className="px-6 pb-8 pt-4 border-t shrink-0">
                <DrawerClose asChild>
                  <Button className="w-full h-12 text-base font-semibold rounded-xl tracking-tight shadow-md hover:shadow-lg transition-all active:scale-[0.98]">
                    Entendi, vamos focar!
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="flex items-center justify-center mt-12 sm:mt-16 mb-4 animate-in fade-in zoom-in duration-700">
        <Image src="/img/six_done_logo.png" alt="Logo" width={280} height={280} priority className="hover:scale-105 transition-transform duration-500" />
      </div>

      <div className="max-w-2xl w-full p-4 sm:p-3 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150 fill-mode-both">
        <TarefaInput onAddTarefa={(tarefa: string) => handleAddTarefa(tarefa)}></TarefaInput>
      </div>

      <div className="max-w-2xl w-full p-4 sm:p-3 flex flex-col gap-3 pb-24">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={tarefas.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tarefas.map((tarefa: any, index: number) => (
              <TarefaItem
                key={tarefa.id}
                tarefaAnterior={tarefas[index - 1]}
                tarefa={tarefa}
                id={tarefa.id}
                numero={index + 1}
                onDeleteTarefa={handleDeleteTarefa}
                onCheckTarefa={handleCheckTarefa}
              />
            ))}
          </SortableContext>
        </DndContext>

        {tarefas.length === 0 && (
          <Empty className="h-64 sm:h-80 bg-muted/20 border-2 border-dashed border-muted-foreground/10 rounded-3xl mt-4 animate-in fade-in duration-700">
            <EmptyHeader className="flex flex-col items-center justify-center">
              <EmptyMedia variant="icon" className="h-16 w-16 bg-primary/5 text-primary/40 rounded-2xl mb-4">
                <ListCheck className="h-8 w-8" />
              </EmptyMedia>
              <EmptyTitle className="text-xl font-semibold opacity-60 tracking-tight">Foco Total</EmptyTitle>
              <EmptyDescription className="max-w-xs text-pretty opacity-50 mt-1">
                Você ainda não adicionou nenhuma tarefa importante para hoje.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </div>
  )
}
