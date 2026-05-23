import {
  SlashCommandBuilder
} from 'discord.js'

export default {

  data:
    new SlashCommandBuilder()

      .setName('정책')

      .setDescription(
        '정책 확인'
      ),

  async execute(interaction, client) {

    return interaction.reply({

      content:
       `https://github.com/sirokage7/Luna/blob/main/TOS.md   https://github.com/sirokage7/Luna/blob/main/PRIVACY.md `,

      ephemeral: true

    })

  }

}
