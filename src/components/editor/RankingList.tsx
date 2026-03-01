"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useRankingStore } from "@/hooks/useRankingStore";
import { SortableItem } from "./SortableItem";
import { AddItemButton } from "./AddItemButton";

export function RankingList() {
  const { state, dispatch } = useRankingStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = state.items.findIndex((item) => item.id === active.id);
    const newIndex = state.items.findIndex((item) => item.id === over.id);

    const newItems = [...state.items];
    const [moved] = newItems.splice(oldIndex, 1);
    newItems.splice(newIndex, 0, moved);

    dispatch({ type: "REORDER_ITEMS", payload: newItems });
  };

  if (state.items.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400 text-sm">
        <p>上のテキストエリアに貼り付けるか、</p>
        <p>手動で項目を追加してください</p>
        <div className="mt-4">
          <AddItemButton />
        </div>
      </div>
    );
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        ランキング
      </label>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={state.items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {state.items.map((item, index) => (
              <SortableItem key={item.id} item={item} rank={index + 1} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <div className="mt-3">
        <AddItemButton />
      </div>
    </div>
  );
}
