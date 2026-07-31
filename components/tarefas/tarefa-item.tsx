import { Check, Trash } from "lucide-react";
import { Button } from "../ui/button";
import { Item, ItemActions, ItemContent, ItemMedia, ItemTitle } from "../ui/item";
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical } from "lucide-react"
import { toast } from "sonner"

export function TarefaItem({ id, tarefa, tarefaAnterior, numero, onDeleteTarefa, onCheckTarefa }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  function handleDelete() {
    onDeleteTarefa(id);
  }

  function handleCheck() {
    if(
      (tarefaAnterior === undefined || tarefaAnterior?.check === true)
    ){
      onCheckTarefa(id);
      return;
    }

    toast.error("Você precisa completar a tarefa anterior para completar esta tarefa", {
      position: "top-center"
    })
  }

  return (
    <Item variant="outline" ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 rounded-md border bg-card p-3">
      <ItemMedia>
        {tarefa.check ? (
          <div className="rounded-full bg-green-500 border-1 w-7 h-7 flex items-center justify-center cursor-pointer" onClick={() => handleCheck()}>
            <Check className="text-white w-4 h-4" />
          </div>
        ) : (
          <div className="rounded-full border-1 w-7 h-7 flex items-center justify-center cursor-pointer" onClick={() => handleCheck()}>
            {numero}
          </div>
        )}

      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          {tarefa.check ? (
            <span className="line-through text-muted-foreground">{tarefa.titulo}</span>
          ): (
            <span>{tarefa.titulo}</span>
          )}
          </ItemTitle>

      </ItemContent>
      <ItemActions>
        <Button
          size="icon-sm"
          variant="destructive"
          className="rounded-full"
          aria-label="Invite"
          onClick={() => handleDelete()}
        >
          <Trash />
        </Button>

        <button
          className="cursor-grab text-muted-foreground hover:text-foreground"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={16} />
        </button>
      </ItemActions>
    </Item>
  )
}