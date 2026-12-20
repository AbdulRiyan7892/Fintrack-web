#!/bin/sh
set -e

# Automatically convert Render's DATABASE_URL (postgres://user:pass@host[:port]/db)
# to Spring Boot JDBC variables if SPRING_DATASOURCE_URL is not already set.
if [ -z "$SPRING_DATASOURCE_URL" ] && [ -n "$DATABASE_URL" ]; then
  case "$DATABASE_URL" in
    postgres://*|postgresql://*)
      stripped="${DATABASE_URL#*://}"
      userinfo="${stripped%%@*}"
      hostportdb="${stripped#*@}"
      export SPRING_DATASOURCE_USERNAME="${SPRING_DATASOURCE_USERNAME:-${userinfo%%:*}}"
      export SPRING_DATASOURCE_PASSWORD="${SPRING_DATASOURCE_PASSWORD:-${userinfo#*:}}"
      hostport="${hostportdb%%/*}"
      dbname="${hostportdb#*/}"
      case "$dbname" in
        *\?*)
          export SPRING_DATASOURCE_URL="jdbc:postgresql://${hostport}/${dbname}"
          ;;
        *)
          export SPRING_DATASOURCE_URL="jdbc:postgresql://${hostport}/${dbname}?sslmode=require"
          ;;
      esac
      ;;
  esac
fi

exec java $JAVA_OPTS -Dserver.port="${PORT:-8080}" -jar /app/app.jar
