"use client"
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Field } from "../ui/field";
import { Input } from "../ui/input";
import { useState } from "react";

export function TarefaInput({onAddTarefa}:any){
    const [tarefa, setTarefa] = useState("");

    function handleAddTarefa(){
        onAddTarefa(tarefa);
        setTarefa("");
    }

    return (
        <Field orientation="horizontal">
          <Input type="search" value={tarefa} onChange={(e) => setTarefa(e.target.value)} className="h-10 text-base" placeholder="Digite uma tarefa" />
          <Button className="h-10 w-15" onClick={handleAddTarefa}>
            <Plus />
          </Button>
        </Field>
    )
}