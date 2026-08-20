export interface Composer {
  id: string
  name: string
  slug: string
  period: 'Baroque' | 'Classical' | 'Romantic' | '20th Century' | 'Contemporary'
  born: number
  died: number | null
  nationality: string
  bio: string
  portraitUrl: string
}

export interface Work {
  id: string
  title: string
  composerId: string
  category: 'Symphony' | 'Concerto' | 'Sonata' | 'Opera' | 'Chamber' | 'Solo Piano' | 'Choral' | 'Ballet'
  key: string
  opusNumber: string
  yearComposed: number | string
  movements: string[]
  description: string
}

export interface Recording {
  id: string
  workId: string
  orchestra: string
  conductor: string
  soloist: string | null
  year: number
  label: string
  isRecommended: boolean
  recommendationLevel?: 'essential' | 'highly-recommended' | 'notable'
  reviewNotes: string
  coverUrl: string
  awards: string[]
  spotifyUrl?: string
}

export type Period = Composer['period']
export type Category = Work['category']
