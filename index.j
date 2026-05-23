// =========================
// 🔹 .env 사용
// =========================
import 'dotenv/config'

// =========================
// 🔹 Node.js 기본 모듈
// =========================
import fs from 'fs'

// =========================
// 🔹 discord.js 가져오기
// =========================
import {
  Client,
  Collection,
  GatewayIntentBits,
  REST,
  Routes
} from 'discord.js'

// =========================
// 🔹 디스코드 클라이언트 생성
// =========================
const client = new Client({

  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]

})

// =========================
// 🔹 명령어 컬렉션 생성
// =========================
client.commands =
  new Collection()

// =========================
// 🔹 commands 폴더 읽기
// =========================
const commandFiles =
  fs.readdirSync('./commands')

    .filter(
      file =>
        file.endsWith('.js')
    )

// =========================
// 🔹 명령어 불러오기
// =========================
for (const file of commandFiles) {

  const command =
    await import(
      `./commands/${file}`
    )

  // 🔹 command 등록
  client.commands.set(

    command.default.data.name,

    command.default

  )

}

// =========================
// 🔹 슬래시 커맨드 배열
// =========================
const commands =
  client.commands.map(
    command =>
      command.data.toJSON()
  )

// =========================
// 🔹 REST API 설정
// =========================
const rest = new REST({

  version: '10'

}).setToken(
  process.env.DISCORD_TOKEN
)

// =========================
// 🔹 전역 커맨드 등록
// =========================
;(async () => {

  try {

    console.log(
      '🔄 커맨드 등록 중...'
    )

    await rest.put(

      Routes.applicationCommands(
        process.env.CLIENT_ID
      ),

      {
        body: commands
      }

    )

    console.log(
      '✅ 커맨드 등록 완료'
    )

  } catch (err) {

    console.error(err)

  }

})()

// =========================
// 🔹 interaction 처리
// =========================
client.on(

  'interactionCreate',

  async interaction => {

    try {

      // =========================
      // 🔹 슬래시 커맨드 처리
      // =========================
      if (
        interaction.isChatInputCommand()
      ) {

        // 🔹 명령어 찾기
        const command =
          client.commands.get(
            interaction.commandName
          )

        // 🔹 명령어 없으면 종료
        if (!command) return

        // 🔹 명령어 실행
        return command.execute(
          interaction,
          client
        )

      }

      // =========================
      // 🔹 선택창 처리
      // =========================
      if (
        interaction.isStringSelectMenu()
      ) {

        // 🔹 report 선택창만 처리
        if (
          interaction.customId ===
          'report_select'
        ) {

          // 🔹 report 명령어 가져오기
          const report =
            client.commands.get(
              'report'
            )

          // 🔹 report 명령어 없으면 종료
          if (!report) return

          // 🔹 선택창 실행
          return report.selectHandler(
            interaction,
            client
          )

        }

      }

      // =========================
      // 🔹 버튼 처리
      // =========================
      if (
        interaction.isButton()
      ) {

        // 🔹 문의 종료 버튼만 처리
        if (
          interaction.customId ===
          'close_ticket'
        ) {

          // 🔹 report 명령어 가져오기
          const report =
            client.commands.get(
              'report'
            )

          // 🔹 report 명령어 없으면 종료
          if (!report) return

          // 🔹 버튼 실행
          return report.buttonHandler(
            interaction,
            client
          )

        }

      }

    } catch (err) {

      // 🔹 에러 출력
      console.error(err)

      try {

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

      } catch (error) {

        console.error(error)

      }

    }

  }

)

// =========================
// 🔹 봇 준비 완료
// =========================
client.once(
  'clientReady',
  () => {
    console.log(
      `✅ 로그인됨: ${client.user.tag}`
    )
  }
)

// =========================
// 🔹 디스코드 로그인
// =========================
client.login(
  process.env.DISCORD_TOKEN
)
