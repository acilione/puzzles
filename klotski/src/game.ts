export type Direction = 'up' | 'down' | 'left' | 'right';
export type Shape = 'goal' | 'vertical' | 'horizontal' | 'square';
export interface Position { readonly x: number; readonly y: number }
export interface Piece extends Position {
  readonly type: Shape;
  readonly name: string;
  readonly w: number;
  readonly h: number;
}
export interface Move { readonly id: number; readonly dir: Direction; readonly steps: number }
export type BoardState = ReadonlyArray<Position>;

interface DirectionInfo {
  dx: number;
  dy: number;
  label: string;
  angle: number;
}

export const pieces: readonly Piece[] = [
  { type:'vertical', name:'Generale', x:0, y:0, w:1, h:2 },
  { type:'goal', name:'Cao Cao', x:1, y:0, w:2, h:2 },
  { type:'vertical', name:'Generale', x:3, y:0, w:1, h:2 },
  { type:'vertical', name:'Generale', x:0, y:2, w:1, h:2 },
  { type:'horizontal', name:'Guan Yu', x:1, y:2, w:2, h:1 },
  { type:'vertical', name:'Generale', x:3, y:2, w:1, h:2 },
  { type:'square', name:'Soldato', x:1, y:3, w:1, h:1 },
  { type:'square', name:'Soldato', x:2, y:3, w:1, h:1 },
  { type:'square', name:'Soldato', x:0, y:4, w:1, h:1 },
  { type:'square', name:'Soldato', x:3, y:4, w:1, h:1 }
];

export const directions: Record<Direction, DirectionInfo> = {
  up:{dx:0,dy:-1,label:'in alto',angle:180}, down:{dx:0,dy:1,label:'in basso',angle:0},
  left:{dx:-1,dy:0,label:'a sinistra',angle:90}, right:{dx:1,dy:0,label:'a destra',angle:-90}
};
export const directionKeys: readonly Direction[] = ['up', 'down', 'left', 'right'];
export const initial = (): BoardState => pieces.map(({x,y})=>({x,y}));
export const won = (state: BoardState): boolean => state[1].x === 1 && state[1].y === 3;
export const coordinate = ({x,y}: Position): string => 'ABCD'[x]+(y+1);

export function isMove(value: unknown): value is Move {
  if (!value || typeof value !== 'object') return false;
  const {id, dir, steps} = value as Partial<Move>;
  return typeof id === 'number' && Number.isInteger(id) && id >= 0 && id < pieces.length
    && typeof dir === 'string' && Object.hasOwn(directions, dir)
    && typeof steps === 'number' && Number.isInteger(steps) && steps >= 1;
}

export function freeSteps(state: BoardState, id: number, dir: Direction): number {
  const {w,h} = pieces[id];
  const {dx,dy} = directions[dir];
  let {x,y} = state[id];
  let distance = 0;
  while (true) {
    x += dx;
    y += dy;
    if (x < 0 || y < 0 || x + w > 4 || y + h > 5) break;
    const blocked = state.some((p,i) => i !== id && x < p.x + pieces[i].w && x + w > p.x
      && y < p.y + pieces[i].h && y + h > p.y);
    if (blocked) break;
    distance++;
  }
  return distance;
}

export function slide(state: BoardState, move: Move): BoardState | null {
  if (!isMove(move) || won(state) || move.steps > freeSteps(state, move.id, move.dir)) return null;
  const {id, dir, steps} = move;
  const {dx,dy} = directions[dir];
  return state.map((p,i) => i === id ? {x:p.x + dx*steps, y:p.y + dy*steps} : p);
}
