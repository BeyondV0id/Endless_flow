import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { CELL_SIZE, DragState, GridItem } from '../types';
import Tile from './Tile';
import Floating from './Floating';
import { getVisualProperties } from '../lib/random';

export default function InfiniteCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  const dragRef = useRef<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    initialOffsetX: 0,
    initialOffsetY: 0,
  });
  const handleResize = useCallback(() => {
    setViewport({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, []);
  //handle wheel/scroll
  const handleWheel = useCallback((e:WheelEvent) =>{
    e.preventDefault();
      let dx = e.deltaX;
      let dy = e.deltaY;

      if (e.deltaMode === 1) {
        dx += 32;
        dy += 32;
      }
      setOffset((prev) => ({
        x: prev.x + dx,
        y: prev.y + dy,
      }));
  },[]);

  const handleMouseDown = useCallback((
    e:React.MouseEvent | React.TouchEvent) =>{
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
      dragRef.current = {
        isDragging:true,
        startX:clientX,
        startY:clientY,
        initialOffsetX : offset.x,
        initialOffsetY : offset.y
      };
      document.body.classList.add('grabbing');
    },[offset]
  );
  const handleMouseMove = useCallback((e: MouseEvent | TouchEvent)=>{
    if(!dragRef.current.isDragging)return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
    const deltaX  = clientX - dragRef.current.startX;
    const deltaY  = clientY - dragRef.current.startY;
    setOffset({
      x: dragRef.current.initialOffsetX - deltaX,
      y: dragRef.current.initialOffsetY - deltaY,
    })
  },[]);
  const handleMouseUp = useCallback(() => {
    dragRef.current.isDragging = false;
    document.body.classList.remove('grabbing');
  }, []);

  useEffect(()=>{
    window.addEventListener('resize',handleResize);
    handleResize();

    //wheel
    const container = containerRef.current;
    if(!container)return;
    container.addEventListener('wheel', handleWheel,{passive:false});
    //drag
    window.addEventListener('mousemove',handleMouseMove);
    window.addEventListener('mouseup',handleMouseUp);
    window.addEventListener('touchmove', handleMouseMove,{passive:false});
    window.addEventListener('touchend',handleMouseUp);

    return ()=>{
      window.removeEventListener('resize',handleResize);
      if(container)
        container.removeEventListener('wheel', handleWheel);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    }
  },[handleResize,handleWheel,handleMouseMove,handleMouseUp]);


  const visibleItems = useMemo(()=>{
    if(viewport.width === 0 || viewport.height === 0)return [];
    const items:GridItem[] = [];
    const buffer = 2;

    const startCol = Math.floor(offset.x/CELL_SIZE) - buffer;
    const endCol = Math.ceil((offset.x + viewport.width)/CELL_SIZE) + buffer;

    const startRow = Math.floor(offset.y/CELL_SIZE) - buffer;
    const endRow = Math.ceil((offset.y + viewport.height)/CELL_SIZE) + buffer;

    for(let x = startCol; x <= endCol; x++){
      for(let y = startRow; y <= endRow; y++){
        const id = `${x},${y}`;
        items.push({
          id,
          gridX:x,
          gridY:y,
          visuals : getVisualProperties(x,y),
        });
      }
    }
    return items;
  },[offset,viewport]);

  return (
    <div
      ref={containerRef}
      className='w-full h-screen overflow-hidden bg-black relative select-none
      cursor-grab active:cursor-grabbing'
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
     >
     <Floating>
        <div
        className='absolute bottom-6 right-6 pointer-events-none text-right
        text-white mix-blend-difference'
        >
          <div className='text-[10px] font-mono opacity-60 mb-1'>POS</div>
          <div className='text-xl font-black font-mono'>
             {Math.round(offset.x)} <span className="text-stone-500">/</span> {Math.round(offset.y)}
          </div>
        </div>

        <div className="w-full h-full relative perspective-[1000px]">
            {visibleItems.map((item) => {
            const left = item.gridX * CELL_SIZE - offset.x;
            const top = item.gridY * CELL_SIZE - offset.y;

            return (
                <Tile
                key={item.id}
                item={item}
                style={{
                    transform: `translate3d(${left}px, ${top}px, 0)`,
                    willChange: 'transform',
                }}
                />
            );
            })}
        </div>
      </Floating>
    </div>
  )
}
