export default {

  name: 'interactionCreate',

  async execute(interaction, client) {

    try {

      // =========================
      // 🔹 슬래시 커맨드 처리
      // =========================
      if (
        interaction.isChatInputCommand()
      ) {

        const command =
          client.commands.get(
            interaction.commandName
          )

        // 🔹 커맨드 없음
        if (!command) return

        // 🔹 실행
        await command.execute(
          interaction,
          client
        )

      }

      // =========================
      // 🔹 버튼 처리
      // =========================
      if (
        interaction.isButton()
      ) {

        const command =
          client.commands.get(
            'report'
          )

        // 🔹 report 커맨드 없음
        if (!command) return

        // 🔹 버튼 핸들러 존재 확인
        if (
          command.buttonHandler
        ) {

          await command.buttonHandler(
            interaction,
            client
          )

        }

      }

      // =========================
      // 🔹 선택창 처리
      // =========================
      if (
        interaction.isStringSelectMenu()
      ) {

        const command =
          client.commands.get(
            'report'
          )

        // 🔹 report 커맨드 없음
        if (!command) return

        // 🔹 선택창 핸들러 존재 확인
        if (
          command.selectHandler
        ) {

          await command.selectHandler(
            interaction,
            client
          )

        }

      }

    } catch (err) {

      // 🔹 에러 출력
      console.error(err)

      // 🔹 이미 응답 여부 확인
      if (
        interaction.deferred ||
        interaction.replied
      ) {

        await interaction.followUp({

          content:
            '❌ 오류 발생',

          ephemeral: true

        })

      } else {

        await interaction.reply({

          content:
            '❌ 오류 발생',

          ephemeral: true

        })

      }

    }

  }

}
