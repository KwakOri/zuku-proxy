import swaggerJsdoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Zuku Proxy API',
    version: '1.0.0',
    description: '학원 주간 보고서를 카카오톡 알림톡으로 전송하는 API 서버',
    contact: {
      name: 'API Support',
      email: 'support@example.com',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: '개발 서버',
    },
    {
      url: 'https://your-app.fly.dev',
      description: '프로덕션 서버',
    },
  ],
  components: {
    securitySchemes: {
      ApiKeyAuth: {
        type: 'apiKey',
        in: 'header',
        name: 'x-api-key',
        description: 'API 인증 키',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: false,
          },
          message: {
            type: 'string',
            example: '에러 메시지',
          },
        },
      },
      TemplateListResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'object',
            properties: {
              templates: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/Template',
                },
              },
              total: {
                type: 'integer',
                example: 10,
              },
            },
          },
        },
      },
      TemplateButton: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            example: '이전 보고서 보러가기',
          },
          ordering: {
            type: 'integer',
            example: 1,
          },
          type: {
            type: 'string',
            enum: ['WL', 'AL', 'DS', 'BK', 'MD', 'BC', 'BT', 'AC'],
            example: 'WL',
            description: 'WL: 웹링크, AL: 앱링크, DS: 배송조회, BK: 봇키워드, MD: 메시지전달, BC: 봇전환, BT: 봇전환(자동응답), AC: 채널추가',
          },
          urlMobile: {
            type: 'string',
            example: 'https://zuku.channel.io/lounge',
          },
          urlPc: {
            type: 'string',
            example: 'https://zuku.channel.io/lounge',
          },
        },
      },
      TemplateComment: {
        type: 'object',
        properties: {
          commentContent: {
            type: 'string',
            example: '정상 승인 처리되었습니다. 감사합니다.',
          },
          commentStatus: {
            type: 'string',
            example: 'APR',
          },
          commentSeqno: {
            type: 'integer',
            example: 1,
          },
          commentCreateAt: {
            type: 'string',
            example: '2025-01-24 19:55:40',
          },
          commentUserName: {
            type: 'string',
            example: '카카오 검수팀',
          },
          regBy: {
            type: 'string',
            example: 'KAKAO',
          },
          regDate: {
            type: 'string',
            example: '2025-01-24 19:55:40',
          },
          updateBy: {
            type: 'string',
            nullable: true,
            example: null,
          },
          updateDate: {
            type: 'string',
            nullable: true,
            example: null,
          },
        },
      },
      Template: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            example: '351J9e9RAH1GdhPQGVgM8HFpBgA',
          },
          status: {
            type: 'string',
            enum: ['PENDING', 'APPROVED', 'REJECTED', 'UNDER_REVIEW'],
            example: 'APPROVED',
          },
          profileId: {
            type: 'string',
            example: '231edu',
          },
          templateCode: {
            type: 'string',
            example: 'cJ5zg1eDBfnugGGE',
          },
          templateName: {
            type: 'string',
            example: '주간보고서 안내',
          },
          templateMessageType: {
            type: 'string',
            example: 'BA',
            description: 'BA: 기본형, EX: 부가정보형, AD: 광고추가형, MI: 복합형',
          },
          templateEmphasizeType: {
            type: 'string',
            example: 'NONE',
            description: 'NONE: 강조표시 없음, TEXT: 강조표시형, IMAGE: 이미지형',
          },
          templateContent: {
            type: 'string',
            example: '[231edu학원 주간보고서]\n\n학생명 : #{studentName}\n주차 : 제#{weekNumber}주차\n출결 : #{attendance}\n과제 : #{homework}\n진도 : #{classProgress}\n코멘트 : #{teacherComment}\n다음 주 : #{nextWeekPlan}',
          },
          buttons: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/TemplateButton',
            },
          },
          fallback: {
            type: 'object',
            nullable: true,
            example: null,
          },
          categoryCode: {
            type: 'string',
            example: '015',
            description: '템플릿 카테고리 코드',
          },
          securityFlag: {
            type: 'boolean',
            example: false,
          },
          kepStatus: {
            type: 'string',
            example: 'APPROVED',
          },
          templateTitle: {
            type: 'string',
            nullable: true,
            example: null,
          },
          templateSubtitle: {
            type: 'string',
            nullable: true,
            example: null,
          },
          templateImageName: {
            type: 'string',
            nullable: true,
            example: null,
          },
          templateImageUrl: {
            type: 'string',
            nullable: true,
            example: null,
          },
          templateComments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/TemplateComment',
            },
          },
          isDeleted: {
            type: 'boolean',
            example: false,
          },
          templateAd: {
            type: 'string',
            nullable: true,
            example: null,
          },
          templateExtra: {
            type: 'string',
            nullable: true,
            example: null,
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-24T10:53:17.000Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-24T10:55:40.000Z',
          },
          syncedAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-24T10:55:40.000Z',
          },
          lastUsedAt: {
            type: 'string',
            format: 'date-time',
            nullable: true,
            example: null,
          },
        },
      },
      AlimtalkRequest: {
        type: 'object',
        required: ['templateId', 'to'],
        properties: {
          sendProfileId: {
            type: 'string',
            description: '채널 ID (선택사항, 환경 변수 사용 가능)',
            example: 'your_channel_id',
          },
          templateId: {
            type: 'string',
            description: '템플릿 ID',
            example: '351J9e9RAH1GdhPQGVgM8HFpBgA',
          },
          to: {
            oneOf: [
              {
                type: 'string',
                description: '단일 수신자 전화번호',
                example: '01012345678',
              },
              {
                type: 'array',
                description: '수신자 배열 (변수 포함 가능)',
                items: {
                  type: 'object',
                  properties: {
                    to: {
                      type: 'string',
                      example: '01012345678',
                    },
                    variables: {
                      type: 'object',
                      additionalProperties: {
                        type: 'string',
                      },
                      example: {
                        name: '홍길동',
                        message: '테스트 메시지',
                      },
                    },
                  },
                },
              },
            ],
          },
          reservation: {
            type: 'string',
            format: 'date-time',
            description: '예약 전송 시간 (ISO8601)',
            example: '2024-12-31T23:59:59+09:00',
          },
          fallback: {
            type: 'object',
            properties: {
              fallbackType: {
                type: 'string',
                enum: ['NONE', 'TEMPLATE', 'CUSTOM'],
                example: 'NONE',
              },
              sender: {
                type: 'string',
                example: '02-1234-5678',
              },
              content: {
                type: 'string',
                example: 'SMS 대체 메시지',
              },
              isAd: {
                type: 'boolean',
                example: false,
              },
              messageType: {
                type: 'string',
                enum: ['SMS', 'LMS', 'MMS'],
                example: 'LMS',
              },
            },
          },
        },
      },
      AlimtalkResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'object',
            properties: {
              groupId: {
                type: 'string',
                example: 'msg_group_12345',
              },
            },
          },
        },
      },
      WeeklyReportData: {
        type: 'object',
        required: ['studentName', 'parentPhone', 'weekNumber', 'attendance', 'homework', 'classProgress', 'teacherComment', 'nextWeekPlan'],
        properties: {
          studentName: {
            type: 'string',
            example: '홍길동',
          },
          parentPhone: {
            type: 'string',
            example: '010-1234-5678',
          },
          weekNumber: {
            type: 'integer',
            example: 1,
          },
          attendance: {
            type: 'string',
            example: '5일 출석',
          },
          homework: {
            type: 'string',
            example: '모든 과제 제출 완료',
          },
          classProgress: {
            type: 'string',
            example: '영어 문법 Unit 3 완료',
          },
          teacherComment: {
            type: 'string',
            example: '수업 집중도가 높고 이해도가 우수합니다.',
          },
          nextWeekPlan: {
            type: 'string',
            example: 'Unit 4 진행 예정',
          },
        },
      },
      WeeklyReportRequest: {
        type: 'object',
        required: ['templateId', 'reportData'],
        properties: {
          templateId: {
            type: 'string',
            example: '351J9e9RAH1GdhPQGVgM8HFpBgA',
          },
          reportData: {
            $ref: '#/components/schemas/WeeklyReportData',
          },
          smsSender: {
            type: 'string',
            description: 'SMS 대체발송 시 사용할 발신번호 (선택사항)',
            example: '02-1234-5678',
          },
        },
      },
      BulkWeeklyReportRequest: {
        type: 'object',
        required: ['templateId', 'reports'],
        properties: {
          templateId: {
            type: 'string',
            example: '351J9e9RAH1GdhPQGVgM8HFpBgA',
          },
          reports: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/WeeklyReportData',
            },
          },
          smsSender: {
            type: 'string',
            description: 'SMS 대체발송 시 사용할 발신번호 (선택사항)',
            example: '02-1234-5678',
          },
        },
      },
      BulkWeeklyReportResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'object',
            properties: {
              success: {
                type: 'integer',
                example: 10,
              },
              failed: {
                type: 'integer',
                example: 0,
              },
              errors: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    studentName: {
                      type: 'string',
                      example: '홍길동',
                    },
                    phone: {
                      type: 'string',
                      example: '010-1234-5678',
                    },
                    error: {
                      type: 'string',
                      example: '전송 실패 사유',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  security: [
    {
      ApiKeyAuth: [],
    },
  ],
};

const options: swaggerJsdoc.Options = {
  swaggerDefinition,
  apis: ['./src/routes/*.ts', './src/index.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
