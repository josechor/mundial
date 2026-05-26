export interface Team {
  id: string
  name: string
  code: string // e.g. "ARG", "BRA"
  confederation: 'UEFA' | 'CONMEBOL' | 'CONCACAF' | 'CAF' | 'AFC' | 'OFC'
  group?: string
  flag?: string
}

export interface Player {
  id: string
  name: string
  teamId: string
  position: 'GK' | 'DEF' | 'MID' | 'FWD'
  number: number
  goals?: number
  assists?: number
}

export interface Match {
  id: string
  homeTeamId: string
  awayTeamId: string
  homeScore?: number
  awayScore?: number
  date: string // ISO 8601
  venue: string
  city: string
  stage: 'group' | 'round_of_32' | 'round_of_16' | 'quarterfinal' | 'semifinal' | 'third_place' | 'final'
  group?: string
  status: 'scheduled' | 'live' | 'finished'
}

export interface Group {
  id: string // e.g. "A"
  teams: Team[]
  matches: Match[]
}

export interface Standing {
  teamId: string
  group: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  points: number
}
