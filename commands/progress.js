import {
  SlashCommandBuilder
} from 'discord.js'

export default {

  data:
    new SlashCommandBuilder()

      .setName('진행상황')

      .setDescription(
        '현재 개발 상태 확인'
      ),

  async execute(interaction) {

    return interaction.reply({

      content:
        '🚧 Luna 개발중...',

      ephemeral: true

    })

  }

}
