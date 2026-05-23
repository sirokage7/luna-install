// =========================
// 🔹 fs 사용
// =========================
import fs from 'fs'

// =========================
// 🔹 discord.js 가져오기
// =========================
import {
  SlashCommandBuilder,
  PermissionFlagsBits
} from 'discord.js'

// =========================
// 🔹 blacklist 명령어
// =========================
export default {

  // =========================
  // 🔹 슬래시 커맨드 정보
  // =========================
  data:
    new SlashCommandBuilder()

      .setName('blacklist')

      .setDescription(
        '블랙리스트 관리'
      )

      // 🔹 관리자만 표시
      .setDefaultMemberPermissions(
        PermissionFlagsBits.Administrator
      )

      // =========================
      // 🔹 add
      // =========================
      .addSubcommand(subcommand =>

        subcommand

          .setName('add')

          .setDescription(
            '유저를 블랙리스트에 추가'
          )

          .addUserOption(option =>

            option

              .setName('user')

              .setDescription(
                '대상 유저'
              )

              .setRequired(true)

          )

          .addStringOption(option =>

            option

              .setName('reason')

              .setDescription(
                '차단 사유'
              )

              .setRequired(true)

          )

      )

      // =========================
      // 🔹 remove
      // =========================
      .addSubcommand(subcommand =>

        subcommand

          .setName('remove')

          .setDescription(
            '유저를 블랙리스트에서 제거'
          )

          .addUserOption(option =>

            option

              .setName('user')

              .setDescription(
                '대상 유저'
              )

              .setRequired(true)

          )

      )

      // =========================
      // 🔹 list
      // =========================
      .addSubcommand(subcommand =>

        subcommand

          .setName('list')

          .setDescription(
            '블랙리스트 목록 확인'
          )

      ),

  // =========================
  // 🔹 실행
  // =========================
  async execute(
    interaction,
    client
  ) {

    // =========================
    // 🔹 관리자 권한 체크
    // =========================
    if (

      !interaction.member.permissions.has(
        PermissionFlagsBits.Administrator
      )

    ) {

      return interaction.reply({

        content:
          '❌ 관리자만 사용 가능합니다.',

        ephemeral: true

      })

    }

    // =========================
    // 🔹 blacklist.json 읽기
    // =========================
    const blacklist =
      JSON.parse(

        fs.readFileSync(
          './data/blacklist.json'
        )

      )

    // =========================
    // 🔹 서브명령어 가져오기
    // =========================
    const subcommand =
      interaction.options.getSubcommand()

    // =========================
    // 🔹 add
    // =========================
    if (
      subcommand === 'add'
    ) {

      // 🔹 유저 가져오기
      const user =
        interaction.options.getUser(
          'user'
        )

      // 🔹 사유 가져오기
      const reason =
        interaction.options.getString(
          'reason'
        )

      // 🔹 이미 등록 확인
      const exists =
        blacklist.find(

          data =>
            data.userId ===
            user.id

        )

      // 🔹 이미 등록됨
      if (exists) {

        return interaction.reply({

          content:
            '❌ 이미 블랙리스트 유저입니다.',

          ephemeral: true

        })

      }

      // =========================
      // 🔹 블랙리스트 추가
      // =========================
      blacklist.push({

        userId:
          user.id,

        reason:
          reason

      })

      // =========================
      // 🔹 저장
      // =========================
      fs.writeFileSync(

        './data/blacklist.json',

        JSON.stringify(
          blacklist,
          null,
          2
        )

      )

      // =========================
      // 🔹 완료 메시지
      // =========================
      return interaction.reply({

        content:
          `✅ ${user} 블랙리스트 추가 완료\n📌 사유: ${reason}`,

        ephemeral: true

      })

    }

    // =========================
    // 🔹 remove
    // =========================
    if (
      subcommand === 'remove'
    ) {

      // 🔹 유저 가져오기
      const user =
        interaction.options.getUser(
          'user'
        )

      // 🔹 존재 확인
      const exists =
        blacklist.find(

          data =>
            data.userId ===
            user.id

        )

      // 🔹 등록 안됨
      if (!exists) {

        return interaction.reply({

          content:
            '❌ 블랙리스트 유저가 아닙니다.',

          ephemeral: true

        })

      }

      // =========================
      // 🔹 제거
      // =========================
      const newBlacklist =
        blacklist.filter(

          data =>
            data.userId !==
            user.id

        )

      // =========================
      // 🔹 저장
      // =========================
      fs.writeFileSync(

        './data/blacklist.json',

        JSON.stringify(
          newBlacklist,
          null,
          2
        )

      )

      // =========================
      // 🔹 완료 메시지
      // =========================
      return interaction.reply({

        content:
          `✅ ${user} 블랙리스트 제거 완료`,

        ephemeral: true

      })

    }

    // =========================
    // 🔹 list
    // =========================
    if (
      subcommand === 'list'
    ) {

      // 🔹 비어있음
      if (
        blacklist.length === 0
      ) {

        return interaction.reply({

          content:
            '📄 블랙리스트가 비어있습니다.',

          ephemeral: true

        })

      }

      // =========================
      // 🔹 목록 생성
      // =========================
      const list =
        blacklist.map(

          data =>

            `👤 <@${data.userId}>\n📌 사유: ${data.reason}`

        ).join('\n\n')

      // =========================
      // 🔹 출력
      // =========================
      return interaction.reply({

        content:
          `📄 블랙리스트 목록\n\n${list}`,

        ephemeral: true

      })

    }

  }

}
