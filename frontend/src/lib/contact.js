export const WHATSAPP_NUMBER = '5511967259314'
export const EMAIL = 'contato@wavesynctech.com.br'

export const WHATSAPP_MESSAGE = [
  'Olá, WaveSync!',
  '',
  'Vim pelo site e gostaria de solicitar um orçamento.',
  '',
  'O que preciso (sistema, plataforma, aplicativo, automação ou site): ',
  'Prazo desejado: ',
  'Referências ou detalhes da operação: ',
].join('\n')

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
