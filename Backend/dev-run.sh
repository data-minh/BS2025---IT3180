#!/bin/sh
set -eu

app_pid=""
last_start_time=0
last_state=""

start_app() {
  echo "Starting Spring Boot dev server..."
  mvn -o -Pdocker-dev -DskipTests spring-boot:run &
  app_pid=$!
  last_start_time="$(date +%s)"
}

stop_app() {
  if [ -n "${app_pid}" ] && kill -0 "${app_pid}" 2>/dev/null; then
    echo "Stopping Spring Boot dev server..."
    kill "${app_pid}" 2>/dev/null || true
    wait "${app_pid}" 2>/dev/null || true
  fi
}

restart_app() {
  stop_app
  start_app
  last_state="$(compute_state)"
}

cleanup() {
  stop_app
  exit 0
}

trap cleanup INT TERM

compute_state() {
  find pom.xml .mvn src -type f \
    ! -path "*/target/*" \
    -exec stat -c "%n:%Y" {} \; | sort | sha1sum | awk "{print \$1}"
}

start_app
last_state="$(compute_state)"

while true; do
  sleep 3
  now="$(date +%s)"

  if [ $((now - last_start_time)) -lt 20 ]; then
    continue
  fi

  current_state="$(compute_state)"
  if [ "${current_state}" != "${last_state}" ]; then
    echo "Source change detected. Restarting backend..."
    restart_app
  elif [ -n "${app_pid}" ] && ! kill -0 "${app_pid}" 2>/dev/null; then
    echo "Backend process exited. Restarting..."
    start_app
    last_state="$(compute_state)"
  fi
done
