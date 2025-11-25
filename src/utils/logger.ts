/**
 * Structured Logger Utility
 * Provides consistent logging across the application
 */

type LogLevel = "error" | "warn" | "info" | "debug";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: any;
}

class Logger {
  private isDevelopment: boolean;

  constructor() {
    this.isDevelopment = process.env.NODE_ENV !== "production";
  }

  private formatLog(entry: LogEntry): string {
    if (this.isDevelopment) {
      // Colorful development logs
      const colors = {
        error: "\x1b[31m", // Red
        warn: "\x1b[33m", // Yellow
        info: "\x1b[36m", // Cyan
        debug: "\x1b[35m", // Magenta
      };
      const reset = "\x1b[0m";
      const color = colors[entry.level];

      return `${color}[${entry.level.toUpperCase()}]${reset} ${entry.timestamp} - ${entry.message}${
        entry.data ? `\n${JSON.stringify(entry.data, null, 2)}` : ""
      }`;
    } else {
      // JSON logs for production (easier to parse)
      return JSON.stringify(entry);
    }
  }

  private log(level: LogLevel, message: string, data?: any): void {
    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      data,
    };

    const formattedLog = this.formatLog(entry);

    switch (level) {
      case "error":
        console.error(formattedLog);
        break;
      case "warn":
        console.warn(formattedLog);
        break;
      case "info":
        console.info(formattedLog);
        break;
      case "debug":
        if (this.isDevelopment) {
          console.debug(formattedLog);
        }
        break;
    }
  }

  error(message: string, error?: Error | any): void {
    this.log("error", message, error instanceof Error ? {
      ...error,
      stack: error.stack,
    } : error);
  }

  warn(message: string, data?: any): void {
    this.log("warn", message, data);
  }

  info(message: string, data?: any): void {
    this.log("info", message, data);
  }

  debug(message: string, data?: any): void {
    this.log("debug", message, data);
  }

  // HTTP request logging helper
  http(method: string, path: string, statusCode: number, duration: number): void {
    const message = `${method} ${path} ${statusCode} - ${duration}ms`;
    
    if (statusCode >= 500) {
      this.error(message);
    } else if (statusCode >= 400) {
      this.warn(message);
    } else {
      this.info(message);
    }
  }
}

// Export singleton instance
export const logger = new Logger();
