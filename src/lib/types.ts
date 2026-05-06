export type NoteTone = 'glow' | 'sea' | 'ember' | 'ink'

export interface NoteRecord {
  id: string
  title: string
  body: string
  x: number
  y: number
  width: number
  height: number
  tone: NoteTone
  cluster: string
  updatedAt: string
}

export interface ViewportState {
  x: number
  y: number
}

export interface WorkspaceSnapshot {
  notes: NoteRecord[]
  viewport: ViewportState
}

export interface RuntimeMeta {
  appName: string
  serverTime: string
  nimEnabled: boolean
  nimModel: string | null
  nimBaseUrl: string
  localModelMode: 'worker-heuristic'
}

export interface ClusterWorkerRequest {
  type: 'cluster'
  notes: Pick<NoteRecord, 'id' | 'title' | 'body' | 'x' | 'y'>[]
}

export interface ClusterLayout {
  id: string
  cluster: string
  x: number
  y: number
}

export interface ClusterWorkerResponse {
  type: 'cluster-result'
  provider: 'worker-heuristic'
  layouts: ClusterLayout[]
}
