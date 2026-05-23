import {
  SlashCommandBuilder
} from 'discord.js'

export default {

  data:
    new SlashCommandBuilder()

      .setName('핑')

      .setDescription(
        '봇 응답속도 확인'
      ),

  async execute(interaction, client) {

    return interaction.reply({

      content:
        `🏓 Ping! ${client.ws.ping}ms`,

      ephemeral: true

    })

  }

}
